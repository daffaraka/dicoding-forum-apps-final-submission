/**
 * Skenario pengujian threadsReducer:
 * - should return the initial state when given by unknown action
 * - should return the threads when given by RECEIVE_THREADS action
 * - should return the threads with the new thread when given by ADD_THREAD action
 * - should add userId to upVotesBy and remove from downVotesBy when given by UP_VOTE_THREAD action
 * - should add userId to downVotesBy and remove from upVotesBy when given by DOWN_VOTE_THREAD action
 * - should remove userId from upVotesBy and downVotesBy when given by NEUTRAL_VOTE_THREAD action
 */
import { describe, it, expect } from 'vitest';
import threadsReducer from './reducer';
import { ActionType } from './action';

const fakeThread = {
  id: 'thread-1',
  title: 'Thread Pertama',
  body: 'Ini adalah thread pertama',
  category: 'General',
  createdAt: '2026-01-01T07:00:00.000Z',
  ownerId: 'users-1',
  upVotesBy: [],
  downVotesBy: [],
  totalComments: 0,
};

describe('threadsReducer function', () => {
  it('should return the initial state when given by unknown action', () => {
    // Arrange
    const initialState = [];
    const action = { type: 'UNKNOWN' };

    // Act
    const nextState = threadsReducer(initialState, action);

    // Assert
    // expect(nextState).toEqual(initialState);
    expect(nextState).toEqual(['salah']);
  });

  it('should return the threads when given by RECEIVE_THREADS action', () => {
    // TODO 1:
    // Arrange: initialState = [], action = { type: ActionType.RECEIVE_THREADS, payload: { threads: [fakeThread] } }
    const initialState = [];
    const action = {
      type: ActionType.RECEIVE_THREADS,
      payload: {
        threads: [fakeThread]
      }
    };
    // Act: panggil threadsReducer(initialState, action)
    const nextState = threadsReducer(initialState, action);
    // Assert: expect(nextState).toEqual(action.payload.threads)
    expect(nextState).toEqual(action.payload.threads);
  });

  it('should return the threads with the new thread when given by ADD_THREAD action', () => {
    // TODO 2:
    // Arrange: initialState = [fakeThread], newThread = { ...fakeThread, id: 'thread-2', title: 'Thread Kedua' }
    const initialState = [fakeThread];
    const newThread = { ...fakeThread, id: 'Thread-2', title: 'Thread kedua woe' };
    //          action = { type: ActionType.ADD_THREAD, payload: { thread: newThread } }
    const action = {
      type: ActionType.ADD_THREAD,
      payload: {
        thread: newThread
      },
    };
    // Act: panggil threadsReducer(initialState, action)
    const nextState = threadsReducer(initialState, action);
    // Assert: expect(nextState).toEqual([newThread, ...initialState])
    expect(nextState).toEqual([newThread, ...initialState]);
  });

  it('should add userId to upVotesBy and remove from downVotesBy when given by UP_VOTE_THREAD action', () => {
    // TODO 3:
    // Arrange: initialState = [{ ...fakeThread, upVotesBy: [], downVotesBy: ['users-1'] }]
    //action = { type: ActionType.UP_VOTE_THREAD, payload: { threadId: 'thread-1', userId: 'users-1' } }
    const initialState = [{
      ...fakeThread,
      upVotesBy: [],
      downVotesBy: ['users-1']
    }];
    const action = {
      type: ActionType.UP_VOTE_THREAD,
      payload: {
        threadId: 'thread-1',
        userId: 'users-1'
      }
    };
    // Act: panggil threadsReducer(initialState, action)
    const nextState = threadsReducer(initialState, action);
    // Assert: expect(nextState[0].upVotesBy).toEqual(['users-1']) & downVotesBy menjadi []
    expect(nextState[0].upVotesBy).toEqual(['users-1']);
    expect(nextState[0].downVotesBy).toEqual([]);
  });

  it('should add userId to downVotesBy and remove from upVotesBy when given by DOWN_VOTE_THREAD action', () => {
    // TODO 4:
    // Arrange: initialState = [{ ...fakeThread, upVotesBy: ['users-1'], downVotesBy: [] }]
    const initialState = [{
      ...fakeThread,
      downVotesBy: [],
      upVotesBy: ['users-1']
    }];
    //          action = { type: ActionType.DOWN_VOTE_THREAD, payload: { threadId: 'thread-1', userId: 'users-1' } }
    const action = {
      type: ActionType.DOWN_VOTE_THREAD,
      payload: {
        threadId: 'thread-1',
        userId: 'users-1'
      }
    };
    // Act & Assert: upVotesBy menjadi [] & downVotesBy menjadi ['users-1']
    const nextState = threadsReducer(initialState, action);
    expect(nextState[0].upVotesBy).toEqual([]);
    expect(nextState[0].downVotesBy).toEqual(['users-1']);

  });

  it('should remove userId from upVotesBy and downVotesBy when given by NEUTRAL_VOTE_THREAD action', () => {
    // TODO 5:
    // Arrange: initialState = [{ ...fakeThread, upVotesBy: ['users-1'], downVotesBy: [] }]
    const initialState = [{
      ...fakeThread,
      upVotesBy: ['users-1'],
      downVotesBy: []
    }];
    //          action = { type: ActionType.NEUTRAL_VOTE_THREAD, payload: { threadId: 'thread-1', userId: 'users-1' } }
    const action = {
      type: ActionType.NEUTRAL_VOTE_THREAD,
      payload: {
        threadId: 'thread-1',
        userId: 'users-1'
      }
    };
    // Act & Assert: upVotesBy dan downVotesBy keduanya menjadi []
    const nextState = threadsReducer(initialState, action);
    expect(nextState[0].upVotesBy).toEqual([]);
    expect(nextState[0].downVotesBy).toEqual([]);

  });
});