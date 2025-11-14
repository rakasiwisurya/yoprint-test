export type TResponseList<T extends { [key: string]: any }> = {
  current_page: number;
  total_record: number;
  has_next: boolean;
  records: T[];
};
