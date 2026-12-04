const api = (() => {

  const BASE_URL = 'https://forum-api.dicoding.dev/v1';


  function putAccessToken(token) {
    localStorage.setItem('accessToken', token);
  }

  function getAccessToken() {
    return localStorage.getItem('accessToken');
  }

  async function _fetchWithUrl(url, options = {}) {
    return fetch(url, {
      ...options,
      headers: {
        ...options.headers,
        Authorization: `Bearer ${getAccessToken()}`,
      }
    });
  }

  async function _parseResponse(response) {
    const responseJson = await response.json();
    const { status, message, data } = responseJson;
    if (status !== 'success') {
      throw new Error(message);
    }
    return data;
  }


  async function getAllThreads() {
    const response = await fetch(`${BASE_URL}/threads`);
    const { threads } = await _parseResponse(response);

    return threads;
  }

  async function createThread({ title, body, category = '' }) {
    const response = await _fetchWithUrl(`${BASE_URL}/threads`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title, body, category }),
    });

    const { thread } = await _parseResponse(response);
    return thread;
  }


  async function getAllUser() {
    const response = await fetch(`${BASE_URL}/users`);
    const { users } = await _parseResponse(response);

    return users;
  }


  async function registerUser({ name, email, password }) {
    const response = await fetch(`${BASE_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password }),
    });

    const { user } = await _parseResponse(response);
    return user;
  }


  async function login({ email, password }) {
    const response = await fetch(`${BASE_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const { token } = await _parseResponse(response);

    return token;

  }


  async function getOwnProfile() {
    const response = await _fetchWithUrl(`${BASE_URL}/users/me`);

    const { user } = await _parseResponse(response);

    return user;
  }


  async function getThreadDetail(id) {
    const response = await fetch(`${BASE_URL}/threads/${id}`);
    const { detailThread } = await _parseResponse(response);
    return detailThread;
  }


  async function createComment({ threadId, content }) {
    const response = await _fetchWithUrl(`${BASE_URL}/threads/${threadId}/comments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ content })
    });

    const { comment } = await _parseResponse(response);

    return comment;
  }


  async function upVoteThread(threadId) {
    const response = await _fetchWithUrl(`${BASE_URL}/threads/${threadId}/up-vote`, {
      method: 'POST',
    });
    const { vote } = await _parseResponse(response);
    return vote;
  }
  async function downVoteThread(threadId) {
    const response = await _fetchWithUrl(`${BASE_URL}/threads/${threadId}/down-vote`, {
      method: 'POST',
    });
    const { vote } = await _parseResponse(response);
    return vote;
  }
  async function neutralVoteThread(threadId) {
    const response = await _fetchWithUrl(`${BASE_URL}/threads/${threadId}/neutral-vote`, {
      method: 'POST',
    });
    const { vote } = await _parseResponse(response);
    return vote;
  }
  async function upVoteComment(threadId, commentId) {
    const response = await _fetchWithUrl(
      `${BASE_URL}/threads/${threadId}/comments/${commentId}/up-vote`,
      {
        method: 'POST',
      }
    );
    const { vote } = await _parseResponse(response);
    return vote;
  }
  async function downVoteComment(threadId, commentId) {
    const response = await _fetchWithUrl(
      `${BASE_URL}/threads/${threadId}/comments/${commentId}/down-vote`,
      {
        method: 'POST',
      }
    );
    const { vote } = await _parseResponse(response);
    return vote;
  }
  async function neutralVoteComment(threadId, commentId) {
    const response = await _fetchWithUrl(
      `${BASE_URL}/threads/${threadId}/comments/${commentId}/neutral-vote`,
      {
        method: 'POST',
      }
    );
    const { vote } = await _parseResponse(response);
    return vote;
  }
  async function getLeaderboards() {
    const response = await fetch(`${BASE_URL}/leaderboards`);
    const { leaderboards } = await _parseResponse(response);
    return leaderboards;
  }


  return {
    putAccessToken,
    getAccessToken,
    registerUser,
    login,
    getOwnProfile,
    getAllUser,
    getAllThreads,
    getThreadDetail,
    createThread,
    createComment,
    upVoteThread,
    downVoteThread,
    neutralVoteThread,
    upVoteComment,
    downVoteComment,
    neutralVoteComment,
    getLeaderboards,
  };
})();


export default api;