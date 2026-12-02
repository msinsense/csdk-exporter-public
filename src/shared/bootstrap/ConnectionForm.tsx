import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/shared/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import type { ConnectionInfo } from './types';

const connectionSchema = z.object({
  url: z.url({
    message: 'Enter a valid Sisense instance URL, e.g. https://your-instance.sisense.com',
  }),
  token: z.string().trim().min(1, 'API token is required'),
});

type ConnectionFormValues = z.infer<typeof connectionSchema>;

export interface ConnectionFormProps {
  /** Called with the validated URL and token. */
  onConnect: (connection: ConnectionInfo) => void;
  /** Initial values, e.g. from a deep link that couldn't auto-connect. */
  prefill?: Partial<ConnectionInfo>;
  title?: string;
  description?: string;
}

/** The connect screen form: Sisense URL + API token, validated with zod. */
export function ConnectionForm({
  onConnect,
  prefill = {},
  title = 'Connect to Sisense',
  description = 'Enter your Sisense instance URL and API token to continue.',
}: ConnectionFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ConnectionFormValues>({
    resolver: zodResolver(connectionSchema),
    defaultValues: { url: prefill.url ?? '', token: prefill.token ?? '' },
  });

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onConnect)} noValidate>
          <div className="flex flex-col gap-2">
            <Label htmlFor="url">Sisense URL</Label>
            <Input
              id="url"
              type="text"
              placeholder="https://your-instance.sisense.com"
              autoComplete="off"
              {...register('url')}
            />
            {errors.url && (
              <p className="text-sm text-destructive" role="alert">
                {errors.url.message}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="token">API token</Label>
            <Input
              id="token"
              type="text"
              autoComplete="off"
              spellCheck={false}
              {...register('token')}
            />
            {errors.token && (
              <p className="text-sm text-destructive" role="alert">
                {errors.token.message}
              </p>
            )}
          </div>
          <Button type="submit" disabled={isSubmitting}>
            Connect
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
