import { ActionType } from './action';


function _applyVote(item, userId, voteType) {
  if (voteType === 'up') {
    return {
      ...item,
      upVotesBy: item.upVotesBy.includes(userId)
        ? item.upVotesBy
        : item.upVotesBy.concat([userId]),
      downVotesBy: item.downVotesBy.filter((id) => id !== userId),
    };
  }


  if (voteType === 'down') {
    return {
      ...item,
      upVotesBy: item.upVotesBy.filter((id) => id !== userId),
      downVotesBy: item.downVotesBy.includes(userId)
        ? item.downVotesBy
        : item.downVotesBy.concat([userId]),
    };
  }
  return {
    ...item,
    upVotesBy: item.upVotesBy.filter((id) => id !== userId),
    downVotesBy: item.downVotesBy.filter((id) => id !== userId),

  };
}



function threadDetailReducer(threadDetail = null, action = {}) {
  switch (action.type) {
  case ActionType.RECEIVE_THREAD_DETAIL:
    return action.payload.threadDetail;
  case ActionType.CLEAR_THREAD_DETAIL:
    return null;
  default:
    break;
  }

  if (!threadDetail) {
    return threadDetail;
  }


  switch (action.type) {
  case ActionType.ADD_COMMENT:
    return {
      ...threadDetail,
      comments: [action.payload.comment, ...threadDetail.comments]
    };
  case ActionType.UP_VOTE_THREAD_DETAIL:
    return _applyVote(threadDetail, action.payload.userId, 'up');

  case ActionType.DOWN_VOTE_THREAD_DETAIL:
    return _applyVote(threadDetail, action.payload.userId, 'down');


  case ActionType.NEUTRAL_VOTE_THREAD_DETAIL:
    return _applyVote(threadDetail, action.payload.userId, 'neutral');

  case ActionType.UP_VOTE_COMMENT:
    return {
      ...threadDetail,
      comments: threadDetail.comments.map((comment) => (
        comment.id === action.payload.commentId
          ? _applyVote(comment, action.payload.userId, 'up')
          : comment
      )),
    };

  case ActionType.DOWN_VOTE_COMMENT:
    return {
      ...threadDetail,
      comments: threadDetail.comments.map((comment) => (
        comment.id === action.payload.commentId
          ? _applyVote(comment, action.payload.userId, 'down')
          : comment
      )),
    };



  case ActionType.NEUTRAL_VOTE_COMMENT:
    return {
      ...threadDetail,
      comments: threadDetail.comments.map((comment) => (
        comment.id === action.payload.commentId
          ? _applyVote(comment, action.payload.userId, 'neutral')
          : comment
      )),
    };


  default:
    return threadDetail;
  }
}


export default threadDetailReducer;