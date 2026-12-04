import { hideLoading, showLoading } from '@dimasmds/react-redux-loading-bar';
import toast from 'react-hot-toast';
import api from '../../utils/api';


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
      toast.success('Akun berhasil didaftarkan. Silakan masuk.');
    } catch (error) {
      toast.error(error.message);
      throw error;
    } finally {
      dispatch(hideLoading());
    }
  };
}


export { ActionType, receiveUsersActionCreator, asyncRegisterUser };