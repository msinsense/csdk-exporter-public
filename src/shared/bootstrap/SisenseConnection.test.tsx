import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactElement, ReactNode } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { SisenseConnection } from './SisenseConnection';

type OnError = (error: Error) => ReactNode;

const { capturedOnError, capturedProps } = vi.hoisted(() => ({
  capturedOnError: { current: null as OnError | null },
  capturedProps: { current: {} as Record<string, unknown> },
}));

vi.mock('@sisense/sdk-ui', () => ({
  SisenseContextProvider: (props: { children: ReactNode; onError: OnError }) => {
    capturedOnError.current = props.onError;
    capturedProps.current = props;
    return props.children;
  },
}));

const connection = { url: 'https://sisense.example.com', token: 'tok' };

beforeEach(() => {
  capturedOnError.current = null;
});

describe('SisenseConnection', () => {
  it('passes the token, or Fusion auth when using the Sisense session', () => {
    const { unmount } = render(
      <SisenseConnection connection={connection} onDisconnect={vi.fn()}>
        x
      </SisenseConnection>,
    );
    expect(capturedProps.current).toMatchObject({ token: 'tok' });
    expect(capturedProps.current).not.toHaveProperty('useFusionAuth');
    unmount();

    render(
      <SisenseConnection
        connection={{ url: connection.url, token: '', useSession: true }}
        onDisconnect={vi.fn()}
      >
        x
      </SisenseConnection>,
    );
    expect(capturedProps.current).toMatchObject({ useFusionAuth: true });
    expect(capturedProps.current).not.toHaveProperty('token');
  });

  it('renders children when there is no error', () => {
    render(
      <SisenseConnection connection={connection} onDisconnect={vi.fn()}>
        <p>App content</p>
      </SisenseConnection>,
    );
    expect(screen.getByText('App content')).toBeInTheDocument();
  });

  it('shows an error card that calls onDisconnect', async () => {
    const user = userEvent.setup();
    const onDisconnect = vi.fn();
    render(
      <SisenseConnection connection={connection} onDisconnect={onDisconnect}>
        <p>App content</p>
      </SisenseConnection>,
    );

    // biome-ignore lint/style/noNonNullAssertion: set by the mocked provider on render
    render(capturedOnError.current!(new Error('Network error.')) as ReactElement);
    expect(screen.getByText('Connection error')).toBeInTheDocument();
    expect(screen.getByText('Network error.')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Back to connection screen' }));
    expect(onDisconnect).toHaveBeenCalledOnce();
  });
});
