import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';
import { processIssue } from '../services/issueProcessor';
const resolver = new Resolver();
resolver.define('getCurrentIssue', async ({ payload }) => {
  const issueKey = payload?.issueKey;
  if (!issueKey) {
    return { error: true, message: 'issueKey is required' };
  }
  const response = await api
    .asUser()
    .requestJira(
      route`/rest/api/3/issue/${issueKey}?fields=summary,description,status,priority`
    );
  console.log('JIRA STATUS:', response.status);
  if (!response.ok) {
    return { error: true, status: response.status };
  }
  const data = await response.json();
  return processIssue(data)
})
resolver.define('testTeamworkGraph', async () => {
  const response = await api.asUser().requestTeamworkGraph(`
    query MyApp_testConnection {
    echo(myString: "Hello world!")
    }
    `);
  console.log('TEAMWORK GRAPH STATUS:', response.status);
  return response.json();
});
resolver.define('analyzeBug', ({ payload }) => {
  const title = payload?.title ?? '';
  const description = payload?.description ?? '';
  const text = `${title} ${description}`.toLowerCase();


  let severity = 'Low';
  if (text.includes('login')) severity = 'Critical';
  else if (text.includes('button')) severity = 'Medium';

  return { title, description, status: 'received', severity };
});

export const handler = resolver.getDefinitions();

