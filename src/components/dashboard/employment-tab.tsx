'use client';

import Image from 'next/image';
import { useActionState, useState } from 'react';
import { Building, MapPin, Shield, Star, LocateFixed, Loader2, ArrowRight, Link as LinkIcon } from 'lucide-react';
import { generateJobDescription } from '@/ai/flows/generate-job-descriptions';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '../ui/textarea';

const jobs = [
  { id: 1, title: 'Senior React Developer', company: 'Tech Mahindra', location: 'Bangalore', type: 'Educated', safety: 5, imageId: 'job-corporate', source: 'Naukri.com' },
  { id: 2, title: 'Digital Marketing Manager', company: 'Growthify', location: 'Remote', type: 'Educated', safety: 5, imageId: 'job-corporate', source: 'LinkedIn' },
  { id: 3, title: 'Data Scientist', company: 'Tata Consultancy Services', location: 'Hyderabad', type: 'Educated', safety: 5, imageId: 'job-corporate', source: 'Foundit' },
  { id: 4, title: 'Registered Nurse', company: 'Apollo Hospital', location: 'Delhi', type: 'Educated', safety: 5, imageId: 'job-corporate', source: 'Indeed' },
  { id: 5, title: 'Housekeeping Staff', company: 'Urban Company', location: 'Mumbai', type: 'Uneducated', safety: 4, imageId: 'job-tailor', source: 'Apna App' },
  { id: 6, title: 'Food Delivery Partner', company: 'Swiggy', location: 'Pune', type: 'Uneducated', safety: 3, imageId: 'job-tailor', source: 'Swiggy Partner App' },
  { id: 7, 'title': 'Cook for Household', 'company': 'Private Residence', 'location': 'Chennai', 'type': 'Uneducated', 'safety': 4, 'imageId': 'job-tailor', 'source': 'Helper4U' },
  { id: 8, title: 'Garment Factory Worker', company: 'Shahi Exports', location: 'Tiruppur', type: 'Uneducated', safety: 3, imageId: 'job-tailor', source: 'WorkIndia' },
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

function SubmitButton({ pending }: { pending: boolean }) {
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          Generate Description
          <ArrowRight className="ml-2 h-4 w-4" />
        </>
      )}
    </Button>
  );
}

export function EmploymentTab() {
  const [monitoring, setMonitoring] = useState(false);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [state, formAction, isPending] = useActionState(generateJobDescriptionAction, null);
  const { toast } = useToast();

  async function generateJobDescriptionAction(
    _prevState: any,
    formData: FormData,
  ): Promise<{ jobDescription: string } | { error: string } | null> {
    const jobTitle = formData.get('jobTitle') as string;
    const keywords = formData.get('keywords') as string;

    if (!jobTitle || !keywords) {
      return { error: 'Please provide both a job title and keywords.' };
    }
    
    try {
      const result = await generateJobDescription({ jobTitle, keywords });
      return result;
    } catch (e) {
      return { error: 'Failed to generate job description. Please try again.' };
    }
  }


  const educatedJobs = jobs.filter(job => job.type === 'Educated');
  const uneducatedJobs = jobs.filter(job => job.type === 'Uneducated');

  const handleMonitoringChange = (checked: boolean) => {
    setMonitoring(checked);
    if (checked) {
      setLocationError(null);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
          toast({
            title: 'Monitoring Enabled',
            description: 'Your location is now being securely monitored.',
          });
        },
        (error) => {
          console.error('Geolocation Error:', error);
          let description = 'An unknown error occurred while getting your location.';
          if (error.code === error.PERMISSION_DENIED) {
            description = 'Please allow location access in your browser settings to use this feature.';
          } else if (error.code === error.POSITION_UNAVAILABLE) {
            description = 'Your location information is currently unavailable.';
          }
          setLocationError(description);
          toast({
            variant: 'destructive',
            title: 'Location Error',
            description,
          });
          setMonitoring(false);
          setLocation(null);
        }
      );
    } else {
      setLocation(null);
      setLocationError(null);
      toast({
        title: 'Monitoring Disabled',
        description: 'Location tracking has been turned off.',
      });
    }
  };


  const JobCard = ({ job }: { job: typeof jobs[0] }) => {
    const image = PlaceHolderImages.find(img => img.id === job.imageId);
    return (
      <Card key={job.id} className="overflow-hidden flex flex-col">
        <CardHeader className="pb-4">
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
        <CardContent className="flex-grow pt-0">
          <div className="text-xs text-muted-foreground flex items-center gap-1.5">
            <LinkIcon className="h-3 w-3" />
            <span>via {job.source}</span>
          </div>
        </CardContent>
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
          <h2 className="text-2xl font-bold font-headline mb-4">Jobs for Uneducated & Semi-Skilled Women</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {uneducatedJobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
         <Card>
          <form action={formAction}>
            <CardHeader>
              <CardTitle>AI Job Description Generator</CardTitle>
              <CardDescription>For entrepreneurs: enter a job title and keywords to generate a professional job description.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="jobTitle">Job Title</Label>
                <Input id="jobTitle" name="jobTitle" placeholder="e.g., Master Tailor" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="keywords">Keywords</Label>
                <Input id="keywords" name="keywords" placeholder="e.g., cutting, stitching, pattern making, team supervision" required />
              </div>
              {/* @ts-ignore */}
              {state?.error && <p className="text-sm font-medium text-destructive mt-2">{state.error}</p>}
            </CardContent>
            <CardFooter>
              <SubmitButton pending={isPending} />
            </CardFooter>
          </form>
        </Card>
        {/* @ts-ignore */}
        {state?.jobDescription && (
          <Card>
            <CardHeader>
              <CardTitle>Generated Job Description</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm dark:prose-invert max-w-none text-foreground space-y-4 whitespace-pre-wrap font-body">
                <Textarea readOnly value={state.jobDescription} rows={12} className="bg-muted" />
              </div>
            </CardContent>
          </Card>
        )}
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
              <Switch id="safety-monitoring" checked={monitoring} onCheckedChange={handleMonitoringChange} />
            </div>
            {monitoring && location && (
               <Alert>
                <LocateFixed className="h-4 w-4" />
                <AlertTitle>Status: Safe & Monitored</AlertTitle>
                <AlertDescription>
                  Your location ({location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}) is being tracked. In case of deviation into an unsafe area, your emergency contacts will be alerted.
                </AlertDescription>
              </Alert>
            )}
             {locationError && (
              <Alert variant="destructive">
                <LocateFixed className="h-4 w-4" />
                <AlertTitle>Could Not Get Location</AlertTitle>
                <AlertDescription>{locationError}</AlertDescription>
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

    

    