"use server";

import { getSession } from "../session";
import { CreateMovement } from "../types/modelTypes";
import { BACKEND_URL } from "../utils";


export const createMovement = async (data: CreateMovement) => {

    const session = await getSession();
      const token = session?.accessToken;
    
      if (!token) {
        return { error: "Not authenticated" };
      }
    
      const res = await fetch(`${BACKEND_URL}/inventory`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
        cache: "no-store",
      });
    
      const result = await res.json();
    
      if (!res.ok) {
        return { ok: false, error: result.message };
      }
    
      return { ok: true, data: result };
}