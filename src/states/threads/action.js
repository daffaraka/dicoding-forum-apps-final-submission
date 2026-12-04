import { hideLoading, showLoading } from '@dimasmds/react-redux-loading-bar';
import toast from 'react-hot-toast';
import api from '../../utils/api';

const ActionType = {
  RECEIVE_THREADS: 'RECEIVE_THREADS',
  ADD_THREAD: 'ADD_THREAD',
  UP_VOTE_THREAD: 'UP_VOTE_THREAD',
  DOWN_VOTE_THREAD: 'DOWN_VOTE_THREAD',
  NEUTRAL_VOTE_THREAD: 'NEUTRAL_VOTE_THREAD'

};


function receiveThreadsActionCreator(threads) {
  return {
    type: ActionType.RECEIVE_THREADS,
    payload: {
      threads
    }
  };
}


function addThreadActionCreator(thread) {
  return {
    type: ActionType.ADD_THREAD,
    payload: {
      thread
    }
  };
}


function upVoteThreadActionCreator({ threadId, userId }) {
  return {
    type: ActionType.UP_VOTE_THREAD,
    payload: {
      threadId,
      userId
    }
  };
}


function downVoteThreadActionCreator({ threadId, userId }) {
  return {
    type: ActionType.DOWN_VOTE_THREAD,
    payload: {
      threadId,
      userId
    }
  };
}


function neutralVoteThreadActionCreator({ threadId, userId }) {
  return {
    type: ActionType.NEUTRAL_VOTE_THREAD,
    payload: {
      threadId,
      userId
    }
  };
}


function asyncAddThread({ title, body, category = '' }) {
  return async (dispatch) => {
    dispatch(showLoading());

    try {
      const thread = await api.createThread({ title, body, category });
      dispatch(addThreadActionCreator(thread));
      toast.success('Thread berhasil diterbitkan.');
    } catch (error) {
      toast.error(error.message);
      throw error;
    } finally {
      dispatch(hideLoading());
    }
  };
}

function asyncToggleUpVoteThread(threadId) {
  return async (dispatch, getState) => {
    const { authUser, threads } = getState();
    if (!authUser) {
      toast.error('Silakan login terlebih dahulu untuk memberikan vote.');
      return;
    }

    const targetThread = threads.find((thread) => thread.id === threadId);
    if (!targetThread) return;

    const isUpVoted = targetThread.upVotesBy.includes(authUser.id);
    const isDownVoted = targetThread.downVotesBy.includes(authUser.id);
    const payload = { threadId, userId: authUser.id };

    if (isUpVoted) {
      // 1. Optimistic update (batalkan up-vote)
      dispatch(neutralVoteThreadActionCreator(payload));
      try {
        await api.neutralVoteThread(threadId);
      } catch (error) {
        toast.error(error.message);
        // 2. Rollback ke up-vote jika API gagal
        dispatch(upVoteThreadActionCreator(payload));
      }
    } else {
      // 1. Optimistic update (ubah jadi up-vote)
      dispatch(upVoteThreadActionCreator(payload));
      try {
        await api.upVoteThread(threadId);
      } catch (error) {
        toast.error(error.message);
        // 2. Rollback cerdas: kembalikan ke down-vote atau netral sesuai kondisi awal
        dispatch(
          isDownVoted
            ? downVoteThreadActionCreator(payload)
            : neutralVoteThreadActionCreator(payload)
        );
      }
    }
  };



}


function asyncToggleDownVoteThread(threadId) {
  return async (dispatch, getState) => {
    const { authUser, threads } = getState();
    if (!authUser) {
      toast.error('Silakan login terlebih dahulu untuk memberikan vote.');
      return;
    }
    const targetThread = threads.find((thread) => thread.id === threadId);
    if (!targetThread) return;
    const isDownVoted = targetThread.downVotesBy.includes(authUser.id);
    const isUpVoted = targetThread.upVotesBy.includes(authUser.id);
    const payload = { threadId, userId: authUser.id };
    if (isDownVoted) {
      // 1. Optimistic update (batalkan up-vote)
      dispatch(neutralVoteThreadActionCreator(payload));
      try {
        await api.neutralVoteThread(threadId);
      } catch (error) {
        toast.error(error.message);
        // 2. Rollback ke up-vote jika API gagal
        dispatch(downVoteThreadActionCreator(payload));
      }
    } else {
      // 1. Optimistic update (ubah jadi up-vote)
      dispatch(downVoteThreadActionCreator(payload));
      try {
        await api.downVoteThread(threadId);
      } catch (error) {
        toast.error(error.message);
        // 2. Rollback cerdas: kembalikan ke down-vote atau netral sesuai kondisi awal
        dispatch(
          isUpVoted
            ? upVoteThreadActionCreator(payload)
            : neutralVoteThreadActionCreator(payload)
        );
      }
    }
  };
}


export {
  ActionType,
  receiveThreadsActionCreator,
  addThreadActionCreator,
  upVoteThreadActionCreator,
  downVoteThreadActionCreator,
  neutralVoteThreadActionCreator,
  asyncAddThread,
  asyncToggleDownVoteThread,
  asyncToggleUpVoteThread
};