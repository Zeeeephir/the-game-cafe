import { useCallback, useEffect, useState } from "react";
import { getCategories } from "../services/categoryService";
import { subscribeLocal } from "../services/localStore";
export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const reload = useCallback(async () => { try { setError(null); setCategories(await getCategories()); } catch (err) { setError(err); } finally { setLoading(false); } }, []);
  useEffect(() => { reload(); return subscribeLocal(reload); }, [reload]);
  return { categories, loading, error, reload };
};
