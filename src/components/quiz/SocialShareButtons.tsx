"use client";

import { Button } from "@/components/ui/button";
import { Twitter, Facebook, Linkedin, Share2 } from "lucide-react"; // Linkedin might be too professional, consider Mail
import { useToast } from "@/hooks/use-toast";

interface SocialShareButtonsProps {
  score: number;
  totalQuestions: number;
  quizTopic: string;
}

export default function SocialShareButtons({ score, totalQuestions, quizTopic }: SocialShareButtonsProps) {
  const { toast } = useToast();
  
  // This needs to be initialized on client-side to avoid hydration errors
  const [pageUrl, setPageUrl] = useState("");
  useEffect(() => {
    setPageUrl(window.location.href);
  }, []);


  const shareText = `I scored ${score} out of ${totalQuestions} on the ParentPro Quiz about "${quizTopic}"! How well do you know parenting?`;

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
    // Generic share for mobile using Web Share API
    ...(typeof navigator !== 'undefined' && navigator.share ? [{
        name: "Share",
        icon: <Share2 className="h-5 w-5" />,
        action: async () => {
            try {
                await navigator.share({
                    title: `My ParentPro Quiz Result!`,
                    text: shareText,
                    url: pageUrl,
                });
            } catch (error) {
                console.error("Error using Web Share API:", error);
                toast({
                    variant: "destructive",
                    title: "Sharing failed",
                    description: "Could not share using your device's share feature.",
                });
            }
        }
    }] : [])
  ];

  if (!pageUrl) return null; // Don't render if URL not yet available

  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold mb-3 text-center text-foreground/80">Share Your Achievement!</h3>
      <div className="flex justify-center items-center gap-3 flex-wrap">
        {shareActions.map((action) => (
          <Button
            key={action.name}
            variant="outline"
            size="lg"
            onClick={action.action ? action.action : () => window.open(action.url, "_blank", "noopener,noreferrer")}
            className="border-primary text-primary hover:bg-primary/10 transition-transform hover:scale-105 shadow"
            aria-label={`Share on ${action.name}`}
          >
            {action.icon}
            <span className="ml-2">{action.name}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}

// Need to import useState and useEffect for client-side pageUrl
import { useState, useEffect } from 'react';
