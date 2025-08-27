import {type ClassValue, clsx} from "clsx";
import {twMerge} from "tailwind-merge";

/**
 * 将字节数转换为人类可读的文件大小格式
 * @param bytes 字节数
 * @returns 格式化后的文件大小字符串 (如 "1.5 MB", "2.3 GB")
 */
export const formatSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  };

export const generateUUID = (): string => {
  return crypto.randomUUID();
};

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}