import React, { useCallback, useEffect, useState } from 'react';
import ForgeReconciler, { Text, Button, Strong, useProductContext } from '@forge/react';
import { invoke } from '@forge/bridge';
const App = () => {
  const context = useProductContext();
  const issueKey = context?.extension?.issue?.key;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null)

  const loadIssue = useCallback(async () => {
    if (!issueKey) return;
    setLoading(true);
    setError(null);
    try {
      const result = await invoke('getCurrentIssue', { issueKey });
      if (result?.error) {
        setError(`Jira aldaa: ${result.status ?? result.message}`);
        setData(null);
      } else {
        setData(result)
      }
    } catch (e) {
      console.error('GET ISSUE ERROR:', e);
      setError('Issue tatahad aldaa garlaa')
    } finally {
      setLoading(false);
    }
  }, [issueKey]);
  useEffect(() => {
    loadIssue();
  }, [loadIssue])
  return (
    <>
      {loading && <Text>Ачаалж байна....</Text>}
      {error && <Text>{error}</Text>}

      {data && (
        <>
          <Text><Strong>{data.issueKey}</Strong>: {data.summary}</Text>
          {data.errorInfo?.found ? (
            <Text>Илэрсэн алдаа: {data.errorInfo.errorType} ({data.errorInfo.message})</Text>
          ) : (
            <Text>Алдаа илрээгүй</Text>
          )}
        </>
      )}
      <Button onClick={loadIssue}>Шинэчлэх</Button>

    </>
  )
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
