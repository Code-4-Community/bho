import type { RouteHandler } from '../routes';
import { response } from '../response';
import { getCurrentUser } from '../auth';
import { getPipelineStatus } from '../pipeline-status';

// GET /pipeline-status
export const pipelineStatusHandler: RouteHandler = async (event) => {
  const user = await getCurrentUser(event);
  if (!user) return response(401, { message: 'Unauthorized' });

  return response(200, await getPipelineStatus());
};
