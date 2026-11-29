import type { Request, Response } from "express";

import * as postsService from "@/services/posts";

export function getPosts(req: Request, res: Response): void {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const sortBy = String(req.query.sortBy) === "likesCount" ? "likesCount" : "createdAt";
  const order = String(req.query.order) === "asc" ? "asc" : "desc";

  res.json(postsService.getPosts({ page, limit, sortBy, order }));
}

export function getPostById(req: Request, res: Response): void {
  const post = postsService.getPostById(req.params.id);

  if (!post) {
    res.status(404).json({ message: "Post not found" });
    return;
    export function getPostsByAuthor(req: Request, res: Response): void {
      res.json({ data: postsService.getUserPosts(req.params.handle) });
    }

    export function getRepostsByAuthor(req: Request, res: Response): void {
      res.json({ data: postsService.getUserReposts(req.params.handle) });
    }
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
    res.status(400).json({ message: "title and content are required" });
    return;
  }

  const post = postsService.createPost({ ...req.body, title, content });

  res.status(201).json(post);
}

export function updatePost(req: Request, res: Response): void {
  const post = postsService.updatePost(req.params.id, req.body);

  if (!post) {
    res.status(404).json({ message: "Post not found" });
    return;
  }

  res.json(post);
}

export function deletePost(req: Request, res: Response): void {
  const deleted = postsService.deletePost(req.params.id);

  if (!deleted) {
    res.status(404).json({ message: "Post not found" });
    return;
  }

  res.status(204).send();
}

export function addLike(req: Request, res: Response): void {
  const post = postsService.addLike(req.params.id);

  if (!post) {
    res.status(404).json({ message: "Post not found" });
    return;
  }

  res.json(post);
}

export function removeLike(req: Request, res: Response): void {
  const post = postsService.removeLike(req.params.id);

  if (!post) {
    res.status(404).json({ message: "Post not found" });
    return;
  }

  res.json(post);
}

export function getPostsByAuthor(req: Request, res: Response): void {
  res.json({ data: postsService.getUserPosts(req.params.handle) });
}

export function getRepostsByAuthor(req: Request, res: Response): void {
  res.json({ data: postsService.getUserReposts(req.params.handle) });
}
