
'use client';

import Image from 'next/image';
import { Briefcase, Star, Building, PenTool, Sprout, Handshake } from 'lucide-react';
import { useTranslations } from '@/hooks/use-translations';
import { PlaceHolderImages } from '@/lib/placeholder-images';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { CareerAdvisor } from './career-advisor';

const freelancers = [
  { 
    id: 1, 
    name: 'Priya S.', 
    skill: 'Content Writer', 
    rating: 4.9, 
    reviews: 82,
    imageId: 'freelancer-2' 
  },
  { 
    id: 2, 
    name: 'Anjali K.', 
    skill: 'Graphic Designer', 
    rating: 4.8, 
    reviews: 65,
    imageId: 'freelancer-1'
  },
  { 
    id: 3, 
    name: 'Sunita M.', 
    skill: 'Home Cook', 
    rating: 5.0, 
    reviews: 112,
    imageId: 'freelancer-3'
  },
];

const projects = [
  {
    id: 1,
    title: 'Logo Design for a New Cafe',
    description: 'We need a modern and friendly logo for our new cafe opening in Mumbai. Looking for a creative designer.',
    budget: '₹8,000 - ₹15,000',
    icon: PenTool,
  },
  {
    id: 2,
    title: 'Blog Articles on Health Topics',
    description: 'Seeking a writer to create 5 well-researched blog posts (800 words each) on women\'s health and wellness.',
    budget: '₹5,000',
    icon: Sprout,
  },
  {
    id: 3,
    title: 'Translate a Document from English to Hindi',
    description: 'We have a 10-page user manual that needs to be accurately translated from English to Hindi for our app.',
    budget: '₹3,500',
    icon: Handshake,
  },
];


function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-amber-400 fill-amber-400' : 'text-muted-foreground/30'}`} />
      ))}
    </div>
  );
}

export function FreelanceTab() {
  const { t } = useTranslations();

  return (
    <div className="space-y-12">
       <CareerAdvisor />
       
       <div className="text-center">
        <h1 className="text-3xl font-bold font-headline text-foreground">{t('freelance.title')}</h1>
        <p className="mt-2 text-lg text-muted-foreground">{t('freelance.description')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-3">
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle>{t('freelance.createProfile.title')}</CardTitle>
              <CardDescription>{t('freelance.createProfile.description')}</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button size="lg">{t('freelance.createProfile.button')}</Button>
            </CardFooter>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold font-headline">{t('freelance.availableProjects.title')}</h2>
          <div className="space-y-4">
             {projects.map(project => (
              <Card key={project.id}>
                <CardHeader className="flex flex-row items-start gap-4">
                  <div className="bg-muted p-3 rounded-lg flex items-center justify-center">
                    <project.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{t(`freelance.projects.${project.title.toLowerCase().replace(/ /g, '').replace(/-/g, '')}.title`)}</CardTitle>
                    <CardDescription>{t(`freelance.projects.${project.title.toLowerCase().replace(/ /g, '').replace(/-/g, '')}.description`)}</CardDescription>
                  </div>
                </CardHeader>
                <CardFooter className="flex justify-between items-center bg-muted/30 py-3 px-6">
                   <div>
                    <span className="text-xs font-semibold text-muted-foreground">{t('freelance.availableProjects.budget')}</span>
                    <p className="font-bold text-foreground">{project.budget}</p>
                  </div>
                  <Button>{t('freelance.availableProjects.apply')}</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-6 lg:sticky lg:top-24">
          <h2 className="text-2xl font-bold font-headline">{t('freelance.featuredFreelancers.title')}</h2>
          <div className="space-y-4">
            {freelancers.map(freelancer => {
               const image = PlaceHolderImages.find(img => img.id === freelancer.imageId);
               return(
              <Card key={freelancer.id} className="overflow-hidden">
                <CardContent className="p-4 flex items-center gap-4">
                   {image && (
                     <Image
                      src={image.imageUrl}
                      alt={freelancer.name}
                      width={80}
                      height={80}
                      className="rounded-full object-cover h-20 w-20 border-2 border-primary/50"
                      data-ai-hint={image.imageHint}
                    />
                  )}
                  <div>
                    <h3 className="font-bold text-lg">{t(`freelance.profiles.${freelancer.name.toLowerCase().replace(/\.|\s/g, '')}.name`)}</h3>
                    <p className="text-sm text-primary font-semibold">{t(`freelance.profiles.${freelancer.skill.toLowerCase().replace(/ /g, '')}.skill`)}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <StarRating rating={freelancer.rating} />
                      <span className="text-xs text-muted-foreground">({freelancer.reviews} {t('freelance.featuredFreelancers.reviews')})</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-0">
                  <Button variant="ghost" className="w-full rounded-none rounded-b-lg">{t('freelance.featuredFreelancers.viewProfile')}</Button>
                </CardFooter>
              </Card>
            )})}
          </div>
        </div>

      </div>
    </div>
  );
}
