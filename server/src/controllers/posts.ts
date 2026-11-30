import type { Request, Response } from "express";

import * as postsService from "@/services/posts";
import type { Post } from "@/types/post";

function getPostType(value: unknown): Post["type"] | undefined {
  if (value === "article" || value === "question" || value === "snippet") {
    return value;
  }

  return undefined;
}

export function getPosts(req: Request, res: Response): void {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const sortBy = String(req.query.sortBy) === "likesCount" ? "likesCount" : "createdAt";
  const order = String(req.query.order) === "asc" ? "asc" : "desc";
  const tab = String(req.query.tab) === "following" ? "following" : "for-you";
  const query = typeof req.query.q === "string" ? req.query.q : undefined;
  const type = getPostType(req.query.type);

  res.json(
    postsService.getPosts({
      page,
      limit,
      sortBy,
      order,
      tab,
      query,
      type,
    }),
  );
}

export function getPostById(req: Request, res: Response): void {
  const post = postsService.getPostById(req.params.id);

  if (!post) {
    res.status(404).json({ error: "Post no encontrado" });
    return;
  }

  res.json(post);
}

export function getPostsByTag(req: Request, res: Response): void {
  const posts = postsService.getPostsByTag(req.params.tag);

  res.json({ data: posts });
}

export function createPost(req: Request, res: Response): void {
  const { title, content } = req.body ?? {};

  if (
    typeof title !== "string" ||
    title.trim() === "" ||
    typeof content !== "string" ||
    content.trim() === ""
  ) {
    res.status(400).json({
      error: "Título y contenido son obligatorios",
    });
    return;
  }

  const post = postsService.createPost({
    ...req.body,
    title,
    content,
  });

  res.status(201).json(post);
}

export function updatePost(req: Request, res: Response): void {
  const post = postsService.updatePost(req.params.id, req.body);

  if (!post) {
    res.status(404).json({ error: "Post no encontrado" });
    return;
  }

  res.json(post);
}

export function deletePost(req: Request, res: Response): void {
  const deleted = postsService.deletePost(req.params.id);

  if (!deleted) {
    res.status(404).json({ error: "Post no encontrado" });
    return;
  }

  res.status(204).send();
}

export function addLike(req: Request, res: Response): void {
  const post = postsService.addLike(req.params.id);

  if (!post) {
    res.status(404).json({ error: "Post no encontrado" });
    return;
  }

  res.json(post);
}

export function removeLike(req: Request, res: Response): void {
  const post = postsService.removeLike(req.params.id);

  if (!post) {
    res.status(404).json({ error: "Post no encontrado" });
    return;
  }

  res.json(post);
}

export function getPostsByAuthor(req: Request, res: Response): void {
  res.json({
    data: postsService.getUserPosts(req.params.handle),
  });
}

export function getRepostsByAuthor(req: Request, res: Response): void {
  res.json({
    data: postsService.getUserReposts(req.params.handle),
  });
}
