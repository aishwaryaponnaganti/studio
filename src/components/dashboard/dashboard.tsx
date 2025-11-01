'use client';

import Image from 'next/image';
import { Bot, Briefcase, Handshake, Lightbulb, LocateFixed, Shield } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { EmploymentTab } from './employment-tab';
import { BusinessTab } from './business-tab';
import { MultilingualAssistant } from './multilingual-assistant';

export function Dashboard() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <>
      <div className="relative w-full h-[400px] md:h-[500px]">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container text-center px-4">
            <h1 className="text-4xl md:text-6xl font-headline font-bold text-foreground">
              Welcome to ShaktiSphere
            </h1>
            <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              A complete ecosystem that empowers Indian women to find safe jobs, launch businesses, and receive constant guidance and protection.
            </p>
          </div>
        </div>
      </div>

      <div className="container -mt-24 md:-mt-32 z-10 relative pb-12 px-4">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-2xl mx-auto h-auto p-2">
            <TabsTrigger value="overview" className="py-2 sm:text-base">Overview</TabsTrigger>
            <TabsTrigger value="employment" className="py-2 sm:text-base">Employment</TabsTrigger>
            <TabsTrigger value="business" className="py-2 sm:text-base">Business</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Briefcase className="text-primary"/> Job Opportunities</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Access verified jobs for educated & uneducated women, powered by AI-driven matching.</CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Lightbulb className="text-primary"/> Business & Entrepreneurship</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Get AI feedback on your business ideas and guidance on funding and resources.</CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Shield className="text-primary"/> Unmatched Safety</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Work confidently with safety-verified jobs, live location tracking, and real-time alerts.</CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Handshake className="text-primary"/> Funding Assistance</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Explore government schemes, bank loans, and fintech options with AI-powered guidance.</CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Bot className="text-primary"/> AI Assistant</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Your 24/7 personal guide available in 24 Indian languages for all your queries.</CardDescription>
                </CardContent>
              </Card>
               <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><LocateFixed className="text-primary"/> Safety Monitoring</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Secure location tracking system to ensure your safety when you travel for work.</CardDescription>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="employment" className="mt-6">
            <EmploymentTab />
          </TabsContent>

          <TabsContent value="business" className="mt-6">
            <BusinessTab />
          </TabsContent>
        </Tabs>
      </div>

      <MultilingualAssistant />
    </>
  );
}
