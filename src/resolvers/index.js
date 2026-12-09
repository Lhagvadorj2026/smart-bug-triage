import Resolver from '@forge/resolver';
import api from '@forge/api'
import { route } from '@forge/api';
import { processIssue } from '../services/issueProcessor';
const resolver = new Resolver();
resolver.define('getCurrentIssue', async (req) => {
  console.log('FULL PAYLOAD:', JSON.stringify(req.payload));
  console.log('GET CURRENT ISSUE STARTED');
  console.log('ISSUE KEY:', req.payload.issueKey)
  const issueKey = req.payload.issueKey;
  const response = await api.asUser().requestJira(

    route`/rest/api/3/issue/${issueKey}`
  );
  console.log('JIRA STATUS:', response.status);
  const data = await response.json()
  console.log('JIRA RESPONSE:', JSON.stringify(data));
  if (response.status === 200) {
    console.log("BEFORE PROCESS ISSUE");
    const processedIssue = processIssue(data);
    console.log("PROCESSED ISSUE:", JSON.stringify(processedIssue));
    return processedIssue;
  } else {
    return {
      error: true,
      status: response.status
    }
  }
})
resolver.define('testTeamworkGraph', async () => {
  console.log('TEST TEAMWORK GRAPH STARTED');

  const response = await api.asUser().requestTeamworkGraph(`
    query MyApp_testConnection {
    echo(myString:"Hello world!")
    }
    `);
  console.log('HTTP STATUS:', response.status);
  const data = await response.json();
  console.log('TEAMWORK GRAPH RESULT:', JSON.stringify(data));
  return data;
})
resolver.define('analyzeBug', (req) => {
  const title = req.payload.title;
  const description = req.payload.description
  const text = description.toLowerCase()
  console.log(title)
  console.log(description)
  let severity
  if (text.includes('login')) {
    severity = 'Critical'

  } else if (text.includes('button')) {
    severity = 'Medium'

  } else {
    severity = 'Low'

  }
  return {
    title: title,
    description: description,
    status: 'received',
    severity: severity
  }
});

export const handler = resolver.getDefinitions();
