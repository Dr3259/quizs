
"use client";

import { Button } from "@/components/ui/button";
import { Twitter, Facebook, Share2, Copy } from "lucide-react"; 
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from 'react';

interface SocialShareButtonsProps {
  score: number; 
  quizTopic: string;
  maxScore: number; 
}

export default function SocialShareButtons({ score, quizTopic, maxScore }: SocialShareButtonsProps) {
  const { toast } = useToast();
  const [pageUrl, setPageUrl] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setPageUrl(window.location.origin + "/quiz/results"); // Use a consistent URL for sharing results page
    }
  }, []);

  if (!pageUrl) return null;

  const shareText = `我在“${quizTopic}”中获得了 ${score}分 (满分 ${maxScore}分)！你也来测测自己是否是合格的父母吧！`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${shareText} ${pageUrl}`);
      toast({
        title: "链接已复制！",
        description: "快去和朋友们分享吧！",
      });
    } catch (err) {
      toast({
        variant: "destructive",
        title: "复制失败",
        description: "无法复制链接，请手动复制。",
      });
    }
  };

  const shareActions = [
    {
      name: "Twitter",
      icon: <Twitter className="h-5 w-5" />,
      url: `https://twitter.com/intent/tweet?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(shareText)}`,
      action: () => window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(shareText)}`, "_blank", "noopener,noreferrer"),
    },
    {
      name: "Facebook",
      icon: <Facebook className="h-5 w-5" />,
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}&quote=${encodeURIComponent(shareText)}`,
      action: () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}&quote=${encodeURIComponent(shareText)}`, "_blank", "noopener,noreferrer"),
    },
    {
      name: "复制链接",
      icon: <Copy className="h-5 w-5" />,
      action: copyLink,
    }
  ];

  if (typeof navigator !== 'undefined' && navigator.share) {
    shareActions.unshift({ // Add Web Share to the beginning if available
        name: "更多分享",
        icon: <Share2 className="h-5 w-5" />,
        action: async () => {
            try {
                await navigator.share({
                    title: `我的${quizTopic}结果！`,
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
    } as any); 
  }


  return (
    <div className="mt-10 mb-6">
      <h3 className="text-xl font-semibold mb-5 text-center text-foreground/80">分享您的考试结果！</h3>
      <div className="flex justify-center items-center gap-3 sm:gap-4 flex-wrap">
        {shareActions.map((action) => (
          <Button
            key={action.name}
            variant="outline"
            size="lg"
            onClick={action.action}
            className="border-primary/70 text-primary hover:bg-primary/10 hover:border-primary transition-transform hover:scale-105 shadow-md"
            aria-label={`分享到 ${action.name}`}
          >
            {action.icon}
            <span className="ml-2.5">{action.name}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}
