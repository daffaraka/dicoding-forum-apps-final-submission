import { hideLoading, showLoading } from '@dimasmds/react-redux-loading-bar';
import api from '../../utils/api';
import toast from 'react-hot-toast';


const ActionType = {
  RECEIVE_USERS: 'RECEIVE_USERS',
};


function receiveUsersActionCreator(users) {
  return {
    type: ActionType.RECEIVE_USERS,
    payload: {
      users
    }
  };
}


function asyncRegisterUser({ name, email, password }) {
  return async (dispatch) => {
    dispatch(showLoading());
    try {
      await api.registerUser({ name, email, password });
    } catch (error) {
      toast.error(error.message);
      throw error;
    } finally {
      dispatch(hideLoading());
    }
  };
}


export { ActionType, receiveUsersActionCreator, asyncRegisterUser };