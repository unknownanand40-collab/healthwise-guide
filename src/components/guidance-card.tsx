"use client";

import * as React from 'react';
import { Check } from 'lucide-react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface GuidanceCardProps {
  icon: React.ReactNode;
  title: string;
  items: string[];
}

export function GuidanceCard({ icon, title, items }: GuidanceCardProps) {
  return (
    <Card className="shadow-md transition-shadow hover:shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          {icon}
          <span className="font-headline">{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li key={index} className="flex items-start gap-3">
              <Check className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
              <span className="text-foreground/90">{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
