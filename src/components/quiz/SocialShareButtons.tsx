"use client";

import { Button } from "@/components/ui/button";
import { Twitter, Facebook, Share2 } from "lucide-react"; 
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from 'react';

interface SocialShareButtonsProps {
  score: number; // Percentage score
  totalQuestions: number; // This will be 100 (for percentage)
  quizTopic: string;
}

export default function SocialShareButtons({ score, quizTopic }: SocialShareButtonsProps) {
  const { toast } = useToast();
  const [pageUrl, setPageUrl] = useState("");

  useEffect(() => {
    // Ensure this runs only on the client
    if (typeof window !== "undefined") {
      setPageUrl(window.location.href);
    }
  }, []);

  if (!pageUrl) return null;

  const shareText = `我在“${quizTopic}”中获得了 ${score}% 的分数！你也来测测看对人生大事的准备度吧！`;

  const shareActions = [
    {
      name: "Twitter",
      icon: <Twitter className="h-5 w-5" />,
      url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(shareText)}`,
    },
    {
      name: "Facebook",
      icon: <Facebook className="h-5 w-5" />,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}&quote=${encodeURIComponent(shareText)}`,
    },
  ];

  // Conditionally add Web Share API button if available
  if (typeof navigator !== 'undefined' && navigator.share) {
    shareActions.push({
        name: "分享",
        icon: <Share2 className="h-5 w-5" />,
        action: async () => {
            try {
                await navigator.share({
                    title: `我的人生大事评测结果！`,
                    text: shareText,
                    url: pageUrl,
                });
            } catch (error) {
                console.error("使用 Web Share API 出错:", error);
                toast({
                    variant: "destructive",
                    title: "分享失败",
                    description: "无法使用您设备的分享功能进行分享。",
                });
            }
        }
    } as any); // Added 'as any' to satisfy TypeScript for conditional structure
  }


  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold mb-3 text-center text-foreground/80">分享您的评测结果！</h3>
      <div className="flex justify-center items-center gap-3 flex-wrap">
        {shareActions.map((action) => (
          <Button
            key={action.name}
            variant="outline"
            size="lg"
            onClick={action.url ? () => window.open(action.url, "_blank", "noopener,noreferrer") : action.action}
            className="border-primary text-primary hover:bg-primary/10 transition-transform hover:scale-105 shadow"
            aria-label={`分享到 ${action.name}`}
          >
            {action.icon}
            <span className="ml-2">{action.name}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}
