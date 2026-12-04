import { ActionType } from './action';

function threadsReducer(threads = [], action = {}) {
  switch (action.type) {
  case ActionType.RECEIVE_THREADS:
    return action.payload.threads;
  case ActionType.ADD_THREAD:
    return [action.payload.thread, ...threads];
  case ActionType.UP_VOTE_THREAD:
    return threads.map((thread) => {
      if (thread.id !== action.payload.threadId) {
        return thread;
      }
      const { userId } = action.payload;
      return {
        ...thread,
        upVotesBy: thread.upVotesBy.includes(userId)
          ? thread.upVotesBy
          : thread.upVotesBy.concat([userId]),
        downVotesBy: thread.downVotesBy.filter((id) => id !== userId),
      };
    });
  case ActionType.DOWN_VOTE_THREAD:
    return threads.map((thread) => {
      if (thread.id !== action.payload.threadId) {
        return thread;
      }
      const { userId } = action.payload;
      return {
        ...thread,
        upVotesBy: thread.upVotesBy.filter((id) => id !== userId),
        downVotesBy: thread.downVotesBy.includes(userId)
          ? thread.downVotesBy
          : thread.downVotesBy.concat([userId]),
      };
    });

  case ActionType.NEUTRAL_VOTE_THREAD:
    return threads.map((thread) => {
      if (thread.id !== action.payload.threadId) {
        return thread;
      }
      const { userId } = action.payload;
      return {
        ...thread,
        upVotesBy: thread.upVotesBy.filter((id) => id !== userId),
        downVotesBy: thread.downVotesBy.filter((id) => id !== userId),
      };
    });
  default:
    return threads;
  }

}



export default threadsReducer;