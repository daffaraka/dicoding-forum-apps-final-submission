import { hideLoading, showLoading } from '@dimasmds/react-redux-loading-bar';
import api from '../../utils/api';
import { receiveUsersActionCreator } from '../users/action';
import { receiveThreadsActionCreator } from '../threads/action';
import toast from 'react-hot-toast';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { asyncPopulateUsersAndThreads } from './action';


const fakeUsersResponse = [
  {
    id: 'users-1',
    name: 'John Doe',
    email: 'john@example.com',
    avatar: 'https://example.com/john.jpg',
  },
];

const fakeThreadsResponse = [
  {
    id: 'thread-1',
    title: 'Thread Pertama',
    body: 'Ini adalah thread pertama',
    category: 'General',
    createdAt: '2026-01-01T07:00:00.000Z',
    ownerId: 'users-1',
    upVotesBy: [],
    downVotesBy: [],
    totalComments: 0,
  },
];



const fakeErrorResponse = new Error('Lho eh, ada error');


describe('asyncPopulateUserAndThreads thunk', () => {
  beforeEach(() => {
    api._getAllUser = api.getAllUser;
    api._getAllThreads = api.getAllThreads;
  });

  afterEach(() => {
    api.getAllUser = api._getAllUser;
    api.getAllThreads = api._getAllThreads;
    delete api._getAllUser;
    delete api._getAllThreads;
  });


  it('should dispatch action correctly when data fetching succes', async () => {
    // Arrange
    api.getAllUser = vi.fn().mockResolvedValue(fakeUsersResponse);
    api.getAllThreads = vi.fn().mockResolvedValue(fakeThreadsResponse);
    const dispatch = vi.fn();

    // Action
    await asyncPopulateUsersAndThreads()(dispatch);


    // Assert
    expect(dispatch).toHaveBeenCalledWith(showLoading());
    expect(dispatch).toHaveBeenCalledWith(receiveUsersActionCreator(fakeUsersResponse));
    expect(dispatch).toHaveBeenCalledWith(receiveThreadsActionCreator(fakeThreadsResponse));
    expect(dispatch).toHaveBeenCalledWith(hideLoading());
  });


  it('should dispatch action and call toasst.error correctly when data fetching failed', async () => {
    // Arrange
    // TODO 2: mock api.getAllUser & api.getAllThreads dengan mockRejectedValue(fakeErrorResponse)
    api.getAllUser = vi.fn().mockRejectedValue(fakeErrorResponse);
    api.getAllThreads = vi.fn().mockRejectedValue(fakeErrorResponse);

    // TODO 3: buat mock dispatch = vi.fn() dan toastErrorSpy = vi.spyOn(toast, 'error').mockImplementation(() => {})
    const dispatch = vi.fn();
    const toastErrorSpy = vi.spyOn(toast, 'error').mockImplementation(() => { });

    // Act
    // TODO 4: jalankan await asyncPopulateUsersAndThreads()(dispatch)
    await asyncPopulateUsersAndThreads()(dispatch);

    // Assert
    // TODO 5: pastikan dispatch dipanggil dengan showLoading() dan hideLoading()
    expect(dispatch).toHaveBeenCalledWith(showLoading());
    expect(dispatch).toHaveBeenCalledWith(hideLoading());

    // TODO 6: pastikan toastErrorSpy dipanggil dengan fakeErrorResponse.message
    expect(toastErrorSpy).toHaveBeenCalledWith(fakeErrorResponse.message);
    // TODO 7: panggil toastErrorSpy.mockRestore()
    toastErrorSpy.mockRestore();
  });


});

