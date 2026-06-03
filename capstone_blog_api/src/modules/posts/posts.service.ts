// TODO(milestone 3): post CRUD + ownership checks + cursor pagination.

import { prisma } from '../../db/client.js';
// import { ForbiddenError, NotFoundError } from '../../middleware/error.js';

export async function listPosts(_cursor: number | undefined, _limit: number) {
  // TODO(milestone 3): cursor pagination
  return [];
}

export async function getPost(_id: number) {
  // TODO(milestone 3): findUnique + NotFoundError
}

export async function createPost(_authorId: number, _input: { title: string; body: string }) {
  // TODO(milestone 3): create with authorId
}

export async function updatePost(_id: number, _authorId: number, _patch: unknown) {
  // TODO(milestone 3): ownership check -> ForbiddenError; update
}

export async function deletePost(_id: number, _authorId: number) {
  // TODO(milestone 3): ownership check -> ForbiddenError; delete
}
