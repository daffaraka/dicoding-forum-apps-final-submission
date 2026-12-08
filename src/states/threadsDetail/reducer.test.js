

/**
 * Skenario pengujian threadDetailReducer:
 * - should return the initial state when given by unknown action
 * - should return the threadDetail when given by RECEIVE_THREAD_DETAIL action
 * - should return null when given by CLEAR_THREAD_DETAIL action
 * - should add new comment to the front of comments when given by ADD_COMMENT action
 * - should toggle upVote, downVote, and neutralVote on threadDetail
 * - should toggle upVote, downVote, and neutralVote on a matching comment
 */
import { describe, it, expect } from 'vitest';
import threadDetailReducer from './reducer';
import { ActionType } from './action';

const fakeThreadDetail = {
  id: 'thread-1',
  title: 'Thread Detail Pertama',
  body: 'Isi thread detail',
  category: 'General',
  createdAt: '2026-01-01T07:00:00.000Z',
  owner: { id: 'users-1', name: 'John Doe', avatar: 'https://example.com/a.jpg' },
  upVotesBy: [],
  downVotesBy: [],
  comments: [
    {
      id: 'comment-1',
      content: 'Komentar pertama',
      createdAt: '2026-01-01T08:00:00.000Z',
      owner: { id: 'users-2', name: 'Jane Doe', avatar: 'https://example.com/b.jpg' },
      upVotesBy: [],
      downVotesBy: [],
    },
  ],
};


describe('threadDetailReducer function', () => {
  it('should return the initial state when given by unknown action', () => {
    // TODO 1: initialState = null, action = { type: 'UNKNOWN' } -> expect(nextState).toBeNull()
    const initialState = null;

    const action = {
      type: 'UNKNOWN',
    };
    const nextState = threadDetailReducer(initialState, action);

    expect(nextState).toBeNull();
  });

  it('should return the threadDetail when given by RECEIVE_THREAD_DETAIL action', () => {
    // TODO 2: payload: { threadDetail: fakeThreadDetail } -> expect(nextState).toEqual(fakeThreadDetail)
    const initialState = [];
    const action = {
      type: ActionType.RECEIVE_THREAD_DETAIL,
      payload: {
        threadDetail: fakeThreadDetail
      }
    };

    const nextState = threadDetailReducer(initialState, action);

    expect(nextState).toEqual(action.payload.threadDetail);
  });

  it('should return null when given by CLEAR_THREAD_DETAIL action', () => {
    // TODO 3: initialState = fakeThreadDetail, action = { type: ActionType.CLEAR_THREAD_DETAIL } -> expect(nextState).toBeNull()
    const initialState = fakeThreadDetail;

    const action = {
      type: ActionType.CLEAR_THREAD_DETAIL,
    };

    const nextState = threadDetailReducer(initialState, action);

    expect(nextState).toBeNull();
  });

  it('should add new comment to the front of comments when given by ADD_COMMENT action', () => {
    // TODO 4: buat newComment (id: 'comment-2'), payload: { comment: newComment }
    const newComment = {
      id: 'comment-2'
    };
    const initialState = fakeThreadDetail;

    const action = {
      type: ActionType.ADD_COMMENT,
      payload: {
        comment: newComment
      }
    };

    const nextState = threadDetailReducer(initialState, action);

    // Assert: expect(nextState.comments).toEqual([newComment, ...fakeThreadDetail.comments])
    expect(nextState.comments).toEqual([newComment, ...fakeThreadDetail.comments]);
  });

  it('should handle UP_VOTE_THREAD_DETAIL, DOWN_VOTE_THREAD_DETAIL, and NEUTRAL_VOTE_THREAD_DETAIL', () => {
    // 1. Up-vote dari kondisi awal (netral)
    const upVotedState = threadDetailReducer(fakeThreadDetail, {
      type: ActionType.UP_VOTE_THREAD_DETAIL,
      payload: {
        userId: 'users-1'
      }
    });
    expect(upVotedState.upVotesBy).toEqual(['users-1']);
    expect(upVotedState.downVotesBy).toEqual([]);

    // 2. Down-vote dari kondisi upVotedState (harus pindah dari upVotesBy ke downVotesBy)
    const downVotedState = threadDetailReducer(upVotedState, {
      // TODO: isi type & payload untuk DOWN_VOTE_THREAD_DETAIL
      type: ActionType.DOWN_VOTE_THREAD_DETAIL,
      payload: {
        userId: 'users-1'
      }
    });
    expect(downVotedState.downVotesBy).toEqual(['users-1']);
    expect(downVotedState.upVotesBy).toEqual([]);
    // TODO: expect downVotedState.upVotesBy menjadi [] dan downVotesBy menjadi ['users-1']

    // 3. Neutral-vote dari kondisi downVotedState (keduanya harus kembali kosong)
    const neutralState = threadDetailReducer(downVotedState, {
      // TODO: isi type & payload untuk NEUTRAL_VOTE_THREAD_DETAIL
      type: ActionType.NEUTRAL_VOTE_THREAD_DETAIL,
      payload: {
        userId: 'users-1'
      }
    });
    expect(neutralState.upVotesBy).toEqual([]);
    expect(neutralState.downVotesBy).toEqual([]);
    // TODO: expect neutralState.upVotesBy dan downVotesBy keduanya menjadi []
  });

});

it('should handle UP_VOTE_COMMENT, DOWN_VOTE_COMMENT, and NEUTRAL_VOTE_COMMENT', () => {
  // TODO 6: uji berurutan dengan payload: { commentId: 'comment-1', userId: 'users-1' }
  // - UP_VOTE_COMMENT -> comments[0].upVotesBy: ['users-1'], downVotesBy: []
  const upVotedCommentState = threadDetailReducer(fakeThreadDetail, {
    type: ActionType.UP_VOTE_COMMENT,
    payload: {
      commentId: 'comment-1',
      userId: 'users-1'
    }
  });
  expect(upVotedCommentState.comments[0].upVotesBy).toEqual(['users-1']);
  expect(upVotedCommentState.comments[0].downVotesBy).toEqual([]);
  // - DOWN_VOTE_COMMENT -> comments[0].upVotesBy: [], downVotesBy: ['users-1']
  const downVotedCommentState = threadDetailReducer(upVotedCommentState, {
    // TODO: isi type & payload untuk DOWN_VOTE_THREAD_DETAIL
    type: ActionType.DOWN_VOTE_COMMENT,
    payload: {
      commentId: 'comment-1',
      userId: 'users-1'
    }
  });
  expect(downVotedCommentState.comments[0].downVotesBy).toEqual(['users-1']);
  expect(downVotedCommentState.comments[0].upVotesBy).toEqual([]);
  // - NEUTRAL_VOTE_COMMENT -> comments[0].upVotesBy: [], downVotesBy: []
  const neutralState = threadDetailReducer(downVotedCommentState, {
    // TODO: isi type & payload untuk NEUTRAL_VOTE_THREAD_DETAIL
    type: ActionType.NEUTRAL_VOTE_COMMENT,
    payload: {
      commentId: 'comment-1',
      userId: 'users-1',
    }
  });
  expect(neutralState.comments[0].upVotesBy).toEqual([]);
  expect(neutralState.comments[0].downVotesBy).toEqual([]);

});