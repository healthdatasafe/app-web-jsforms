import { useEffect, useState, useMemo } from 'react';
import { JsonForms } from '@jsonforms/react';
import {
  materialCells,
  materialRenderers
} from '@jsonforms/material-renderers';
import MenuItem from '@mui/material/MenuItem';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import { getSchema, getItems, type ResultSchema } from './hdsLibService';

// CSS Classes
const classes = {
  dataContent: {
    display: 'flex',
    justifyContent: 'center',
    borderRadius: '0.25em',
    backgroundColor: '#cecece',
    marginBottom: '1rem'
  }
};


export default function App() {
  const [itemKey, setItemKey] = useState('');
  const [itemsList, setItemsList] = useState<Array<{key: string, label: string}>>([]);

  const [data, setData] = useState<object>({});
  const stringifiedData = useMemo(() => JSON.stringify(data, null, 2), [data]);

  const [schemaDef, setSchemaDef] = useState<ResultSchema | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSelectChange = (event: SelectChangeEvent) => {
    setItemKey(event.target.value as string);
  };

  useEffect(() => {
    if (itemKey == null || itemKey.length == 0) return;
    const data = getSchema(itemKey);
    setSchemaDef(data);
  }, [itemKey]);

  useEffect(() => {
    async function run() {
      setLoading(true);
      const items = await getItems();
      setItemsList(items);
      setLoading(false);
    }
    run();
  }, []);

  return (
    <div className="container">
      <h1>HDS - Form Tester</h1>
      {loading && <div className="status">Loading...</div>}

      {!loading && (
        <Select
            labelId="select-item"
            id="simple-select"
            value={itemKey}
            label="HDS item"
            onChange={handleSelectChange}
          >
            {itemsList.map((item) => (
              <MenuItem value={item.key}>{item.label}</MenuItem>
            ))}
          </Select>
      )}
       <hr/>

      {!loading && schemaDef && (
        <>
          <JsonForms
            schema={schemaDef.schema}
            // uischema={schemaDef.uiSchema}
            renderers={materialRenderers}
            cells={materialCells}
            data={data}
            onChange={({ data }) => setData(data)}
          />
          <hr/>
          <div style={classes.dataContent}>
            <pre id="boundData">{stringifiedData}</pre>
          </div>
        </>
      )}
    </div>
  );
}


