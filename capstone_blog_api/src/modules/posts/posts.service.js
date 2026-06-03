// TODO(milestone 3): post CRUD + ownership checks + cursor pagination.

import { prisma } from '../../db/client.js';
// import { ForbiddenError, NotFoundError } from '../../middleware/error.js';

export async function listPosts(_cursor, _limit) {
  // TODO(milestone 3): cursor pagination
  return [];
}

export async function getPost(_id) {
  // TODO(milestone 3): findUnique + NotFoundError
}

export async function createPost(_authorId, _input) {
  // TODO(milestone 3): create with authorId
}

export async function updatePost(_id, _authorId, _patch) {
  // TODO(milestone 3): ownership check -> ForbiddenError; update
}

export async function deletePost(_id, _authorId) {
  // TODO(milestone 3): ownership check -> ForbiddenError; delete
}
