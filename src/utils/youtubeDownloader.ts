import ytdl from 'ytdl-core';
import fs from 'fs';
import path from 'path';
import { pipeline } from 'stream';
import { promisify } from 'util';

const pipelineAsync = promisify(pipeline);

export interface VideoInfo {
  title: string;
  duration: string;
  url: string;
  thumbnail: string;
  lengthSeconds: number;
}

export class YouTubeDownloader {
  private downloadPath: string;
  private maxDurationSeconds: number = 600; // 10分钟限制

  constructor() {
    this.downloadPath = path.join(process.cwd(), 'temp');
    this.ensureDownloadDirectory();
  }

  private ensureDownloadDirectory() {
    if (!fs.existsSync(this.downloadPath)) {
      fs.mkdirSync(this.downloadPath, { recursive: true });
    }
  }

  async getVideoInfo(url: string): Promise<VideoInfo | null> {
    try {
      if (!ytdl.validateURL(url)) {
        return null;
      }

      const info = await ytdl.getInfo(url);
      const videoDetails = info.videoDetails;
      
      return {
        title: videoDetails.title,
        duration: this.formatDuration(parseInt(videoDetails.lengthSeconds)),
        url: url,
        thumbnail: videoDetails.thumbnails[0]?.url || '',
        lengthSeconds: parseInt(videoDetails.lengthSeconds)
      };
    } catch (error) {
      console.error('获取视频信息失败:', error);
      return null;
    }
  }

  async downloadVideo(url: string): Promise<string | null> {
    try {
      // 验证 URL
      if (!ytdl.validateURL(url)) {
        throw new Error('无效的 YouTube URL');
      }

      // 获取视频信息
      const info = await ytdl.getInfo(url);
      const videoDetails = info.videoDetails;

      // 检查视频时长
      if (parseInt(videoDetails.lengthSeconds) > this.maxDurationSeconds) {
        throw new Error('视频时长超过限制（最大10分钟）');
      }

      // 生成文件名
      const timestamp = Date.now();
      const fileName = `video_${timestamp}.mp4`;
      const filePath = path.join(this.downloadPath, fileName);

      // 选择最佳画质（最高720p）
      const format = ytdl.chooseFormat(info.formats, {
        quality: 'highestvideo',
        filter: format => format.container === 'mp4' && format.hasVideo && format.hasAudio
      });

      if (!format) {
        // 如果没有找到合适的格式，使用默认
        const stream = ytdl(url, {
          quality: 'highest',
          filter: 'audioandvideo'
        });
        
        await pipelineAsync(stream, fs.createWriteStream(filePath));
      } else {
        const stream = ytdl(url, { format: format });
        await pipelineAsync(stream, fs.createWriteStream(filePath));
      }

      return filePath;
    } catch (error) {
      console.error('视频下载失败:', error);
      return null;
    }
  }

  private formatDuration(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  }

  cleanupFile(filePath: string) {
    try {
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
        console.log(`已删除临时文件: ${filePath}`);
      }
    } catch (error) {
      console.error('删除文件失败:', error);
    }
  }

  // 获取文件大小（MB）
  getFileSize(filePath: string): number {
    try {
      const stats = fs.statSync(filePath);
      return stats.size / (1024 * 1024); // 转换为 MB
    } catch (error) {
      return 0;
    }
  }
}