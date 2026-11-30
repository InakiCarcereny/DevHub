import type { Request, Response } from "express";

import * as postsService from "@/services/posts";
import * as tagsService from "@/services/tags";

export function getTrendingTags(req: Request, res: Response): void {
  const limit = Number(req.query.limit) || 5;
  const query = typeof req.query.q === "string" ? req.query.q.trim() : "";

  if (query.length > 0) {
    res.json({
      data: tagsService.searchTags(query, limit),
    });
    return;
  }

  res.json({
    data: tagsService.getTrendingTags(limit),
  });
}

export function getFollowedTags(_req: Request, res: Response): void {
  res.json({
    data: tagsService.getFollowedTags(),
  });
}

export function getTagCard(req: Request, res: Response): void {
  const tag = tagsService.getTagCardByLabel(req.params.tag);

  if (!tag) {
    res.status(404).json({
      error: "Tag no encontrado",
    });
    return;
  }

  res.json(tag);
}

export function getPostsByTag(req: Request, res: Response): void {
  const posts = postsService.getPostsByTag(req.params.tag);

  res.json({
    data: posts,
  });
}
