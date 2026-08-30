/**
 * apiService.js — Central API bridge to Spring Boot backend (http://localhost:8080)
 *
 * Every function:
 *  - Returns the parsed data on success.
 *  - Returns null on network/offline errors so callers fall through to localStorage.
 *  - Throws a readable Error for KNOWN backend validation errors (4xx responses).
 */

const BASE = 'http://localhost:8080/api';

// ── Shared fetch helper ─────────────────────────────────────────
async function apiFetch(path, options = {}) {
  try {
    const res = await fetch(`${BASE}${path}`, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });

    if (res.ok) {
      const json = await res.json();
      // ApiResponse wrapper: { success, message, data } OR direct array/object
      return json.data !== undefined ? json.data : json;
    }

    // Known backend error (validation, conflict, etc.)
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `Request failed with status ${res.status}`);
  } catch (e) {
    if (e.message && !e.message.startsWith('Failed to fetch') && !e.message.includes('NetworkError') && !e.message.includes('net::')) {
      // Re-throw known backend errors
      throw e;
    }
    // Network/offline — return null so caller falls back to localStorage
    console.warn(`[apiService] Backend offline for ${path}:`, e.message);
    return null;
  }
}

// ── COURSES ──────────────────────────────────────────────────────
export async function apiGetAllCourses() {
  return apiFetch('/courses');
}

export async function apiCreateCourse(courseData, trainerEmail) {
  const params = trainerEmail ? `?trainerEmail=${encodeURIComponent(trainerEmail)}` : '';
  return apiFetch(`/courses${params}`, {
    method: 'POST',
    body: JSON.stringify(courseData),
  });
}

export async function apiEnrollInCourse(courseId) {
  return apiFetch(`/courses/${courseId}/enroll`, { method: 'POST' });
}

// ── TRAININGS ─────────────────────────────────────────────────────
export async function apiGetAllTrainings() {
  return apiFetch('/trainings');
}

export async function apiCreateTraining(trainingData, trainerEmail) {
  const params = trainerEmail ? `?trainerEmail=${encodeURIComponent(trainerEmail)}` : '';
  return apiFetch(`/trainings${params}`, {
    method: 'POST',
    body: JSON.stringify(trainingData),
  });
}

export async function apiRegisterForTraining(trainingId) {
  return apiFetch(`/trainings/${trainingId}/attend`, { method: 'POST' });
}

// ── ASSESSMENTS ───────────────────────────────────────────────────
export async function apiGetAllAssessments() {
  return apiFetch('/assessments');
}

export async function apiGetAssessmentById(id) {
  return apiFetch(`/assessments/${id}`);
}

export async function apiCreateAssessment(assessmentData, trainerEmail) {
  const params = trainerEmail ? `?trainerEmail=${encodeURIComponent(trainerEmail)}` : '';
  return apiFetch(`/assessments${params}`, {
    method: 'POST',
    body: JSON.stringify(assessmentData),
  });
}

export async function apiSubmitAssessment(submitData) {
  return apiFetch('/assessments/submit', {
    method: 'POST',
    body: JSON.stringify(submitData),
  });
}

export async function apiGetAssessmentResults({ learnerEmail, trainerEmail } = {}) {
  const params = new URLSearchParams();
  if (learnerEmail) params.append('learnerEmail', learnerEmail);
  if (trainerEmail) params.append('trainerEmail', trainerEmail);
  const query = params.toString() ? `?${params.toString()}` : '';
  return apiFetch(`/assessments/results${query}`);
}

// ── AUTH & USERS (Admin & Auth) ──────────────────────────────────
export async function apiRegisterUser(registerData) {
  return apiFetch('/auth/register', {
    method: 'POST',
    body: JSON.stringify(registerData),
  });
}

export async function apiLoginUser(loginData) {
  return apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify(loginData),
  });
}

export async function apiGetAllUsers() {
  return apiFetch('/users');
}

export async function apiApproveUser(userId) {
  return apiFetch(`/users/${userId}/approve`, { method: 'PUT' });
}

export async function apiUpdateUserRole(userId, role) {
  return apiFetch(`/users/${userId}/role?role=${encodeURIComponent(role)}`, { method: 'PUT' });
}

// ── ANNOUNCEMENTS ─────────────────────────────────────────────────
export async function apiGetAnnouncements() {
  return apiFetch('/announcements');
}

export async function apiPublishAnnouncement(announcementData) {
  return apiFetch('/announcements', {
    method: 'POST',
    body: JSON.stringify(announcementData),
  });
}

// ── LIBRARY ───────────────────────────────────────────────────────
export async function apiGetLibraryResources() {
  return apiFetch('/library');
}

export async function apiAddLibraryResource(resourceData, trainerEmail) {
  const params = trainerEmail ? `?trainerEmail=${encodeURIComponent(trainerEmail)}` : '';
  return apiFetch(`/library${params}`, {
    method: 'POST',
    body: JSON.stringify(resourceData),
  });
}

// ── FEEDBACK ──────────────────────────────────────────────────────
export async function apiSubmitFeedback(feedbackData) {
  return apiFetch('/feedback', {
    method: 'POST',
    body: JSON.stringify(feedbackData),
  });
}

export async function apiGetAllFeedback() {
  return apiFetch('/feedback');
}

export async function apiGetFeedbackForCourse(courseId) {
  return apiFetch(`/feedback/course/${courseId}`);
}

// ── DELETE OPERATIONS ─────────────────────────────────────────────
export async function apiDeleteCourse(id) {
  return apiFetch(`/courses/${id}`, { method: 'DELETE' });
}

export async function apiDeleteTraining(id) {
  return apiFetch(`/trainings/${id}`, { method: 'DELETE' });
}

export async function apiDeleteAssessment(id) {
  return apiFetch(`/assessments/${id}`, { method: 'DELETE' });
}

export async function apiDeleteAnnouncement(id) {
  return apiFetch(`/announcements/${id}`, { method: 'DELETE' });
}

export async function apiDeleteLibraryResource(id) {
  return apiFetch(`/library/${id}`, { method: 'DELETE' });
}

export async function apiDeleteUser(id) {
  return apiFetch(`/users/${id}`, { method: 'DELETE' });
}
