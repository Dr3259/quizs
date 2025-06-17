"use client";

import { Button } from "@/components/ui/button";
import { Twitter, Facebook, Share2 } from "lucide-react"; 
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from 'react';

interface SocialShareButtonsProps {
  score: number; // This will now be percentage score
  totalQuestions: number; // This will be 100 (for percentage)
  quizTopic: string;
}

export default function SocialShareButtons({ score, totalQuestions, quizTopic }: SocialShareButtonsProps) {
  const { toast } = useToast();
  const [pageUrl, setPageUrl] = useState("");

  useEffect(() => {
    setPageUrl(window.location.href);
  }, []);

  if (!pageUrl) return null;

  // Score is now a percentage
  const shareText = `我在关于“${quizTopic}”的人生大事评测中，观点契合度达到了 ${score}%！你也来测测看对未来的规划吧！`;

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
    ...(typeof navigator !== 'undefined' && navigator.share ? [{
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
    }] : [])
  ];

  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold mb-3 text-center text-foreground/80">分享您的思考！</h3>
      <div className="flex justify-center items-center gap-3 flex-wrap">
        {shareActions.map((action) => (
          <Button
            key={action.name}
            variant="outline"
            size="lg"
            onClick={action.action ? action.action : () => window.open(action.url, "_blank", "noopener,noreferrer")}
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
