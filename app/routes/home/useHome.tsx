import { useCallback, useEffect, useState, type ChangeEvent } from "react";
import { useDebounce } from "use-debounce";
import { defaultCurrentPage, defaultLimit, defaultTotalData } from "~/assets/data/constants";
import { useAppDispatch, useAppSelector } from "~/hooks/redux";
import { getAnimes, resetAnimes } from "~/redux/features/animeSlice";
import type { TAnime } from "~/types/anime";

const useHome = () => {
  const [search, setSearch] = useState("");
  const [keyword] = useDebounce(search, 250);
  const [data, setData] = useState<TAnime[]>([]);
  const [isDataLoading, setIsDataLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(defaultCurrentPage);
  const [totalData, setTotalData] = useState(defaultTotalData);

  const dispatch = useAppDispatch();

  const {
    animes: { current_page, total_record, records: animes },
    isAnimesLoading,
    animesSuccess,
  } = useAppSelector(state => state.anime);

  const onSearch = (e: ChangeEvent<HTMLInputElement>) => setSearch(e.target.value);
  const onClear = () => setSearch("");

  useEffect(() => {
    return () => {
      dispatch(resetAnimes());
    };
  }, [dispatch]);

  const getData = useCallback(async () => {
    const payload = {
      limit: defaultLimit,
      page: currentPage,
      q: keyword,
    };

    dispatch(getAnimes(payload));
  }, [currentPage, keyword, dispatch]);

  useEffect(() => {
    getData();
  }, [keyword]);

  useEffect(() => {
    if (isDataLoading) getData();
  }, [currentPage, isDataLoading, getData]);

  useEffect(() => {
    if (animesSuccess) {
      setCurrentPage(current_page);
      setTotalData(total_record);
    }
  }, [animesSuccess, current_page, total_record]);

  return {
    currentPage,
    totalData,
    animes,
    isAnimesLoading,
    search,
    onSearch,
    onClear,
    setCurrentPage,
    setIsDataLoading,
  };
};

export default useHome;
