import axios from 'axios'

// =========================================================
// API Configuration
// =========================================================

// Production Backend
const API_BASE_URL =
  'https://openslate-ug9b.onrender.com/api'

// =========================================================
// Axios Instance
// =========================================================

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 220000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// =========================================================
// Response Interceptor
// =========================================================

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.detail ||
      error.response?.data?.message ||
      error.message ||
      'Something went wrong'

    return Promise.reject(
      new Error(message)
    )
  }
)

// =========================================================
// PROJECTS
// =========================================================

export const projectsApi = {
  getAll: () =>
    api
      .get('/projects/')
      .then((response) => response.data),

  getOne: (id) =>
    api
      .get(`/projects/${id}`)
      .then((response) => response.data),

  create: (data) =>
    api
      .post('/projects/', data)
      .then((response) => response.data),

  delete: (id) =>
    api
      .delete(`/projects/${id}`)
      .then((response) => response.data),
}

// =========================================================
// DOCUMENTS
// =========================================================

export const documentsApi = {
  getByProject: (projectId) =>
    api
      .get(`/documents/project/${projectId}`)
      .then((response) => response.data),

  getOne: (id) =>
    api
      .get(`/documents/${id}`)
      .then((response) => response.data),

  upload: (
    projectId,
    file,
    onProgress
  ) => {
    const formData = new FormData()

    formData.append(
      'file',
      file
    )

    formData.append(
      'project_id',
      projectId
    )

    return api
      .post(
        '/documents/upload',
        formData,
        {
          headers: {
            'Content-Type':
              'multipart/form-data',
          },

          onUploadProgress: (event) => {
            if (
              event.total &&
              onProgress
            ) {
              const percentage =
                Math.round(
                  (event.loaded * 100) /
                    event.total
                )

              onProgress(
                percentage
              )
            }
          },
        }
      )
      .then(
        (response) =>
          response.data
      )
  },

  delete: (id) =>
    api
      .delete(`/documents/${id}`)
      .then(
        (response) =>
          response.data
      ),
}

// =========================================================
// PIPELINE
// =========================================================

export const pipelineApi = {
  process: (documentId) =>
    api
      .post(
        `/pipeline/process/${documentId}`
      )
      .then(
        (response) =>
          response.data
      ),

  status: (documentId) =>
    api
      .get(
        `/pipeline/status/${documentId}`
      )
      .then(
        (response) =>
          response.data
      ),
}

// =========================================================
// CHUNKS
// =========================================================

export const chunksApi = {
  getByDocument: (
    documentId,
    query = ''
  ) => {
    const params = query
      ? { q: query }
      : {}

    return api
      .get(
        `/documents/${documentId}/chunks`,
        {
          params,
        }
      )
      .then(
        (response) =>
          response.data
      )
  },

  getOne: (
    documentId,
    chunkId
  ) =>
    api
      .get(
        `/documents/${documentId}/chunks/${chunkId}`
      )
      .then(
        (response) =>
          response.data
      ),
}

// =========================================================
// CHAT
// =========================================================

export const chatApi = {
  ask: (
    query,
    projectId
  ) =>
    api
      .post(
        '/chat/ask',
        {
          query,
          project_id:
            projectId,
        }
      )
      .then(
        (response) =>
          response.data
      ),

  history: (
    projectId
  ) =>
    api
      .get(
        `/chat/history/${projectId}`
      )
      .then(
        (response) =>
          response.data
      ),

  clearHistory: (
    projectId
  ) =>
    api
      .delete(
        `/chat/history/${projectId}`
      )
      .then(
        (response) =>
          response.data
      ),
}

// =========================================================
// HEALTH
// =========================================================

export const healthApi = {
  check: () =>
    api
      .get('/health')
      .then(
        (response) =>
          response.data
      ),
}

// =========================================================
// Default Export
// =========================================================

export default api