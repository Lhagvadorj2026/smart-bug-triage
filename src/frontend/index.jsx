import React, { useEffect, useState } from 'react';
import ForgeReconciler, { Text, Textfield, TextArea, Button, useProductContext } from '@forge/react';
import { invoke } from '@forge/bridge';

const App = () => {
  const [data, setData] = useState(null);
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const context = useProductContext();
  const issueKey = context?.extension?.issue?.key
  console.log('FRONTEND ISSUE KEY:', issueKey);
  useEffect(() => {
    console.log('FRONTEND ISSUE KEY:', issueKey);
    if (!issueKey) return
    invoke('getCurrentIssue', { issueKey })
      .then((result) => {
        console.log('JIRA ISSUE RESULT:', result);
        setData(result);
      })
      .catch((error) => {
        console.error('GET ISSUE ERROR:', error);
      });

  }, [issueKey]);
  return (
    <>
      <Text>Hello world!</Text>
      <Text>{data?.fields?.summary}</Text>
      <Text>{data?.fields?.status?.name}</Text>
      <Text>{data?.severity}</Text>
      <Text>{context?.extension?.issue?.id}</Text>
      <Text>{context?.extension?.issue?.key}</Text>
      <Textfield onChange={(e) => setTitle(e.target.value)} type="text" />
      <TextArea onChange={(e) => setDescription(e.target.value)} name="" id=""></TextArea>
      <Button onClick={() => {
        invoke('getCurrentIssue', { issueKey }).then(setData)
      }}>  Get Current Issue</Button>
      <Button onClick={async () => {
        const result = await invoke('testTeamworkGraph')
      }} >Test Teamwork Graph</Button>
    </>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
