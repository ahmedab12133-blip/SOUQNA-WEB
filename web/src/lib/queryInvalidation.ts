import type { QueryClient } from '@tanstack/react-query';

export async function invalidateListingQueries(
  queryClient: QueryClient,
  options: { adId?: string; removeAdDetail?: boolean } = {}
): Promise<void> {
  const tasks: Promise<unknown>[] = [
    queryClient.invalidateQueries({ queryKey: ['latest_ads'] }),
    queryClient.invalidateQueries({ queryKey: ['search_ads'] }),
    queryClient.invalidateQueries({ queryKey: ['my_ads'] }),
    queryClient.invalidateQueries({ queryKey: ['admin_dashboard'] }),
    queryClient.invalidateQueries({ queryKey: ['favorites_ads'] }),
  ];

  if (options.adId) {
    if (options.removeAdDetail) {
      queryClient.removeQueries({ queryKey: ['ad_detail', options.adId] });
    } else {
      tasks.push(queryClient.invalidateQueries({ queryKey: ['ad_detail', options.adId] }));
    }
  }

  await Promise.all(tasks);
}
