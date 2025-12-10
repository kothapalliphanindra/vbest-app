"use client";

import { initializeIcons } from "@fluentui/font-icons-mdl2";

export default function IconProvider() {
  initializeIcons();   // <-- IMPORTANT: registers all icons
  return null;
}
