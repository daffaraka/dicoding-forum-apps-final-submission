/**
 * Skenario pengujian VoteControls component:
 * - should render upVote and downVote counts and aria-pressed state correctly
 * - should call onUpVote when up-vote button is clicked
 * - should call onDownVote when down-vote button is clicked
 */
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import VoteControls from './VoteControls';

describe('VoteControls component', () => {
  it('should render upVote and downVote counts and aria-pressed state correctly', () => {
    render(
      <VoteControls
        upVotesBy={['user-1', 'user-2']}
        downVotesBy={['user-3']}
        authUserId="user-1"
        onUpVote={() => {}}
        onDownVote={() => {}}
      />
    );

    const upVoteButton = screen.getByRole('button', { name: 'Up-vote' });
    const downVoteButton = screen.getByRole('button', { name: 'Down-vote' });

    expect(upVoteButton).toHaveTextContent('2');
    expect(upVoteButton).toHaveAttribute('aria-pressed', 'true');
    expect(downVoteButton).toHaveTextContent('1');
    expect(downVoteButton).toHaveAttribute('aria-pressed', 'false');
  });

  it('should call onUpVote when up-vote button is clicked', async () => {
    const user = userEvent.setup();
    const mockUpVote = vi.fn();

    render(
      <VoteControls
        upVotesBy={[]}
        downVotesBy={[]}
        authUserId="user-1"
        onUpVote={mockUpVote}
        onDownVote={() => {}}
      />
    );

    await user.click(screen.getByRole('button', { name: 'Up-vote' }));

    expect(mockUpVote).toHaveBeenCalledTimes(1);
  });

  it('should call onDownVote when down-vote button is clicked', async () => {
    const user = userEvent.setup();
    const mockDownVote = vi.fn();

    render(
      <VoteControls
        upVotesBy={[]}
        downVotesBy={[]}
        authUserId="user-1"
        onUpVote={() => {}}
        onDownVote={mockDownVote}
      />
    );

    await user.click(screen.getByRole('button', { name: 'Down-vote' }));

    expect(mockDownVote).toHaveBeenCalledTimes(1);
  });
});
