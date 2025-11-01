'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Building, MapPin, Shield, Star } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const jobs = [
  { id: 1, title: 'Corporate Admin', company: 'Tech Solutions Ltd.', location: 'Bangalore', type: 'Educated', safety: 5, imageId: 'job-corporate' },
  { id: 2, title: 'Master Tailor', company: 'Shree Garments', location: 'Jaipur', type: 'Uneducated', safety: 4, imageId: 'job-tailor' },
  { id: 3, title: 'Data Entry Operator (Remote)', company: 'InfoData Inc.', location: 'Work from Home', type: 'Educated', safety: 5, imageId: 'job-corporate' },
  { id: 4, title: 'Beauty Services Professional', company: 'Glamour Salon', location: 'Mumbai', type: 'Uneducated', safety: 4, imageId: 'job-tailor' },
  { id: 5, title: 'Healthcare Assistant', company: 'Apollo Hospital', location: 'Delhi', type: 'Educated', safety: 5, imageId: 'job-corporate' },
  { id: 6, title: 'Housekeeping Staff', company: 'Elite Services', location: 'Pune', type: 'Uneducated', safety: 3, imageId: 'job-tailor' },
];

function SafetyRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < rating ? 'text-primary fill-primary' : 'text-muted-foreground/50'}`} />
      ))}
    </div>
  );
}

export function EmploymentTab() {
  const [monitoring, setMonitoring] = useState(false);

  const educatedJobs = jobs.filter(job => job.type === 'Educated');
  const uneducatedJobs = jobs.filter(job => job.type === 'Uneducated');

  const JobCard = ({ job }: { job: typeof jobs[0] }) => {
    const image = PlaceHolderImages.find(img => img.id === job.imageId);
    return (
      <Card key={job.id} className="overflow-hidden flex flex-col">
        <CardHeader className="pb-0">
          {image && (
            <div className="relative h-40 w-full mb-4">
              <Image
                src={image.imageUrl}
                alt={job.title}
                fill
                className="object-cover rounded-md"
                data-ai-hint={image.imageHint}
              />
            </div>
          )}
          <CardTitle>{job.title}</CardTitle>
          <CardDescription className="flex items-center gap-2 pt-1">
            <Building className="h-4 w-4" /> {job.company}
          </CardDescription>
          <div className="flex justify-between items-center pt-2">
            <Badge variant={job.type === 'Educated' ? 'default' : 'secondary'}>{job.type}</Badge>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" /> {job.location}
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-grow"></CardContent>
        <CardFooter className="flex justify-between items-center bg-muted/50 py-3 px-6">
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-muted-foreground">Safety Rating</span>
            <SafetyRating rating={job.safety} />
          </div>
          <Button>Apply Now</Button>
        </CardFooter>
      </Card>
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        <div>
          <h2 className="text-2xl font-bold font-headline mb-4">Jobs for Educated Women</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {educatedJobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold font-headline mb-4">Jobs for Uneducated Women</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {uneducatedJobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </div>
      <div>
        <Card className="sticky top-20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Shield /> Safety Monitoring</CardTitle>
            <CardDescription>Enable live monitoring when traveling for a job to ensure your security.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-4 p-4 border rounded-lg bg-background">
              <Label htmlFor="safety-monitoring" className="text-base font-medium flex-grow">
                {monitoring ? 'Monitoring Active' : 'Enable Monitoring'}
              </Label>
              <Switch id="safety-monitoring" checked={monitoring} onCheckedChange={setMonitoring} />
            </div>
            {monitoring && (
               <Alert>
                <Shield className="h-4 w-4" />
                <AlertTitle>Status: Safe</AlertTitle>
                <AlertDescription>
                  We are tracking your location securely. In case of deviation into an unsafe area, your emergency contacts will be alerted.
                </AlertDescription>
              </Alert>
            )}
            <Button variant="destructive" className="w-full">
              Send Emergency Alert
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
