import { configureStore } from '@reduxjs/toolkit';
import { loadingBarReducer } from '@dimasmds/react-redux-loading-bar';
import authUserReducer from './authUser/reducer';
import categoryFilterReducer from './categoryFilter/reducer';
import isPreloadReducer from './isPreload/reducer';
import leaderboardReducer from './leaderboards/reducer';
import threadsReducer from './threads/reducer';
import threadDetailReducer from './threadsDetail/reducer';
import usersReducer from './users/reducer';

const store = configureStore({
  reducer: {
    authUser: authUserReducer,
    isPreload: isPreloadReducer,
    users: usersReducer,
    threads: threadsReducer,
    threadDetail: threadDetailReducer,
    leaderboards: leaderboardReducer,
    categoryFilter: categoryFilterReducer,
    loadingBar: loadingBarReducer,
  },
});

export default store;
