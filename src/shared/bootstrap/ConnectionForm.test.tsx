import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ConnectionForm } from './ConnectionForm';

describe('ConnectionForm', () => {
  it('shows validation errors for an invalid URL and an empty token', async () => {
    const user = userEvent.setup();
    const onConnect = vi.fn();
    render(<ConnectionForm onConnect={onConnect} />);

    await user.type(screen.getByLabelText('Sisense URL'), 'not-a-url');
    await user.click(screen.getByRole('button', { name: 'Connect' }));

    expect(await screen.findByText(/valid Sisense instance URL/i)).toBeInTheDocument();
    expect(screen.getByText('API token is required')).toBeInTheDocument();
    expect(onConnect).not.toHaveBeenCalled();
  });

  it('calls onConnect with the URL and token on valid input', async () => {
    const user = userEvent.setup();
    const onConnect = vi.fn();
    render(<ConnectionForm onConnect={onConnect} />);

    await user.type(screen.getByLabelText('Sisense URL'), 'https://demo.sisense.com');
    await user.type(screen.getByLabelText('API token'), 'my-token');
    await user.click(screen.getByRole('button', { name: 'Connect' }));

    expect(onConnect).toHaveBeenCalledWith(
      { url: 'https://demo.sisense.com', token: 'my-token' },
      expect.anything(),
    );
  });

  it('prefills fields', () => {
    render(<ConnectionForm onConnect={vi.fn()} prefill={{ url: 'https://my.sisense.com' }} />);

    expect(screen.getByLabelText('Sisense URL')).toHaveValue('https://my.sisense.com');
    expect(screen.getByLabelText('API token')).toHaveValue('');
  });

  it('accepts a custom title and description', () => {
    render(<ConnectionForm onConnect={vi.fn()} title="Sign in" description="Use your token." />);

    expect(screen.getByText('Sign in')).toBeInTheDocument();
    expect(screen.getByText('Use your token.')).toBeInTheDocument();
  });
});
