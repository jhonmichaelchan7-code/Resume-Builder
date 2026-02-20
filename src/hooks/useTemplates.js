import { useState } from 'react';

const useTemplates = () => {
  const [templates, setTemplates] = useState([
    { id: 1, name: 'Template One', preview: 'path/to/preview1.jpg' },
    { id: 2, name: 'Template Two', preview: 'path/to/preview2.jpg' },
  ]);

  const selectTemplate = (id) => {
    // Placeholder: select template logic
    console.log('Selected template:', id);
  };

  return { templates, selectTemplate };
};

export default useTemplates;