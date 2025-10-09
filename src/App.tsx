import { useEffect, useState, useMemo } from 'react';
import { JsonForms } from '@jsonforms/react';
import {
  materialCells,
  materialRenderers,
} from '@jsonforms/material-renderers';
import { getSchema, type ResultSchema } from './hdsLibService';

function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState<T>(value);
  useEffect(() => {
    const handle = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(handle);
  }, [value, delayMs]);
  return debounced;
}

export default function App() {
   const [query, setQuery] = useState('');

  const [data, setData] = useState<object>({});
  const stringifiedData = useMemo(() => JSON.stringify(data, null, 2), [data]);


  const [schemaDef, setSchemaDef] = useState<ResultSchema | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<ResultSchema | null>(null);

  const debouncedQuery = useDebouncedValue(query, 300);

  useEffect(() => {
    let cancelled = false;
    async function run() {
      setError(null);
      setSelected(null);
      if (!debouncedQuery.trim()) {
        setSchemaDef(null);
        return;
      }
      setLoading(true);
      try {
        const data = await getSchema(debouncedQuery);
        if (!cancelled) setSchemaDef(data);
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    run();
    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);


  return (
    <div className="container">
      <h1>HDS - Form Tester</h1>
      <input
        className="searchInput"
        type="text"
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoFocus
      />
      
      <hr/>

      {loading && <div className="status">Loading...</div>}
      {error && <div className="error">{error}</div>}

      {!loading && !error && schemaDef && (
        <JsonForms
          schema={schemaDef.schema}
          uischema={schemaDef.uiSchema}
          renderers={materialRenderers}
          cells={materialCells}
          data={data}
          onChange={({ data }) => setData(data)}
        />
      )}

      {!loading && !error && !schemaDef && debouncedQuery.trim() && (
        <div className="status">No results</div>
      )}
    </div>
  );
}


