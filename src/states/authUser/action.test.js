/**
 * Skenario pengujian asyncSetAuthUser thunk:
 * - should dispatch action and store token correctly when login success
 * - should call toast.error, dispatch hideLoading, and throw error when login failed
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { hideLoading, showLoading } from '@dimasmds/react-redux-loading-bar';
import toast from 'react-hot-toast';
import api from '../../utils/api';
import { asyncSetAuthUser, setAuthUserActionCreator } from './action';

const fakeToken = 'fake-access-token';
const fakeAuthUser = {
  id: 'users-1',
  name: 'John Doe',
  email: 'john@example.com',
  avatar: 'https://example.com/john.jpg',
};
const fakeErrorResponse = new Error('Email atau kata sandi salah');


describe('asyncSetAuthUser thunk', () => {
  beforeEach(() => {
    api._login = api.login;
    api._putAccessToken = api.putAccessToken;
    api._getOwnProfile = api.getOwnProfile;
  });

  afterEach(() => {
    api.login = api._login;
    api.putAccessToken = api._putAccessToken;
    api.getOwnProfile = api._getOwnProfile;
    delete api._login;
    delete api._putAccessToken;
    delete api._getOwnProfile;
  });



  it('should dispatch action and store token correctly when login succees', async () => {
    // Arrange
    api.login = vi.fn().mockResolvedValue(fakeToken);
    api.putAccessToken = vi.fn();
    api.getOwnProfile = vi.fn().mockResolvedValue(fakeAuthUser);
    const dispatch = vi.fn();

    // Action
    await asyncSetAuthUser({ email: 'john@example.com', password: 'secret' })(dispatch);
    // Assert
    // TODO 1: pastikan api.login dipanggil dengan { email:
    expect(api.login).toHaveBeenCalledWith({
      email: 'john@example.com',
      password: 'secret'
    });

    // TODO 2: pastikan api.putAccessToken dipanggil dengan fakeToken
    expect(api.putAccessToken).toHaveBeenCalledWith(fakeToken);

    // TODO 3: pastikan dispatch dipanggil dengan showLoading(), setAuthUserActionCreator(fakeAuthUser), dan hideLoading()
    expect(dispatch).toHaveBeenCalledWith(showLoading());
    expect(dispatch).toHaveBeenCalledWith(setAuthUserActionCreator(fakeAuthUser));
    expect(dispatch).toHaveBeenCalledWith(hideLoading());
  });


  it('should call toast.error, dispatch hide Loading, and throw error when login failed', async () => {
    // Arrange
    api.login = vi.fn().mockRejectedValue(fakeErrorResponse);
    api.putAccessToken = vi.fn();
    api.getOwnProfile = vi.fn();
    const dispatch = vi.fn();
    const toastErrorSpy = vi.spyOn(toast, 'error').mockImplementation(() => { });

    // Act & Assert
    // TODO 4: bungkus pemanggilan asyncSetAuthUser dengan await expect(...).rejects.toThrow(fakeErrorResponse.message)
    await expect(
      asyncSetAuthUser({
        email: 'john@example.com',
        password: 'secret',
      })(dispatch)
    ).rejects.toThrow(fakeErrorResponse.message);


    // TODO 5: pastikan dispatch dipanggil dengan showLoading() dan hideLoading()
    expect(dispatch).toHaveBeenCalledWith(showLoading());
    expect(dispatch).toHaveBeenCalledWith(hideLoading());

    // TODO 6: pastikan dispatch TIDAK dipanggil dengan setAuthUserActionCreator (gunakan .not.toHaveBeenCalledWith)
    expect(dispatch).not.toHaveBeenCalledWith(setAuthUserActionCreator(fakeAuthUser));
    // TODO 7: pastikan toastErrorSpy dipanggil dengan fakeErrorResponse.message, lalu panggil toastErrorSpy.mockRestore()expect(toastErrorSpy).toHaveBeenCalled(fakeErrorResponse.message);

    expect(toastErrorSpy).toHaveBeenCalledWith(fakeErrorResponse.message);

  });
});