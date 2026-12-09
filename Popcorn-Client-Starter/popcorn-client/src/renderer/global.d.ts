export {};

declare global {
  interface Window {
    popcorn: {
      getStatus: () => Promise<{
        appVersion: string;
        platform: string;
        launcherCore: string;
        ready: boolean;
        message: string;
      }>;
    };
  }
}
