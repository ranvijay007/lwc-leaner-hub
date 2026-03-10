import { LightningElement, api, track } from 'lwc';

export default class TopicContent extends LightningElement {
	@api topicId;
	@track currentLesson = 0;
	@track lessonContent = [];

	topics = {
		basics: {
			title: 'LWC Basics',
			lessons: [
				{
					id: 1,
					title: 'What is Lightning Web Components?',
					description: 'LWC is a lightweight JavaScript framework for building web components on Salesforce.',
					keyPoints: [
						'Modern JavaScript (ES6+)',
						'Web Standards compliant',
						'Lightweight and fast',
						'Integrates with Salesforce',
						'Component-based architecture'
					],
					codeExample: `import { LightningElement } from 'lwc';\n\nexport default class HelloWorld extends LightningElement {\n  greeting = 'Hello, World!';\n}`
				},
				{
					id: 2,
					title: 'Component Structure',
					description: 'Learn the three required files for every LWC component.',
					keyPoints: [
						'JavaScript file (.js) - Component logic',
						'HTML file (.html) - Component template',
						'Metadata file (.js-meta.xml) - Configuration',
						'CSS file (.css) - Optional styling',
						'Folder structure matters'
					],
					codeExample: `<!-- myComponent/myComponent.html -->\n<template>\n  <div class="container">\n    <h1>{title}</h1>\n  </div>\n</template>`
				},
				{
					id: 3,
					title: 'Component Properties',
					description: 'Understanding public and private properties in LWC.',
					keyPoints: [
						'Public properties with @api',
						'Private properties with standard syntax',
						'Property reactivity',
						'Default values',
						'Property watching'
					],
					codeExample: `import { LightningElement, api } from 'lwc';\n\nexport default class MyComponent extends LightningElement {\n  @api userId; // Public property\n  userName = ''; // Private property\n}`
				},
				{
					id: 4,
					title: 'Templates and Data Binding',
					description: 'Master template syntax and data binding in LWC.',
					keyPoints: [
						'Expression binding {variable}',
						'Property binding [property]',
						'Event binding onclick',
						'Two-way binding with data-*',
						'Template filters and formatting'
					],
					codeExample: `<template>\n  <div class="header">\n    <h1>{title}</h1>\n    <button onclick={handleClick}>Click Me</button>\n    <input value={inputValue} onchange={handleChange} />\n  </div>\n</template>`
				},
				{
					id: 5,
					title: 'Lifecycle Hooks',
					description: 'LWC lifecycle methods and when to use them.',
					keyPoints: [
						'connectedCallback()',
						'disconnectedCallback()',
						'render()',
						'renderedCallback()',
						'errorCallback()'
					],
					codeExample: `export default class MyComponent extends LightningElement {\n  connectedCallback() {\n    console.log('Component added to DOM');\n    this.loadData();\n  }\n\n  renderedCallback() {\n    console.log('DOM rendered');\n  }\n}`
				}
			]
		},
		decorators: {
			title: 'Decorators & Properties',
			lessons: [
				{
					id: 1,
					title: '@api Decorator',
					description: 'Making properties public with @api decorator.',
					keyPoints: [
						'Exposes component properties',
						'Enables parent-child communication',
						'Reactive property changes',
						'Works with property setters',
						'Useful for inter-component communication'
					],
					codeExample: `import { LightningElement, api } from 'lwc';\n\nexport default class ChildComponent extends LightningElement {\n  @api recordId;\n  @api recordName;\n\n  set recordId(value) {\n    this._recordId = value;\n    this.loadRecord();\n  }\n\n  get recordId() {\n    return this._recordId;\n  }\n}`
				},
				{
					id: 2,
					title: '@track Decorator',
					description: 'Tracking property changes with @track.',
					keyPoints: [
						'Forces reactivity for nested objects',
						'Updated in LWC 58+',
						'Track objects and arrays',
						'Ensures template re-render',
						'Performance considerations'
					],
					codeExample: `import { LightningElement, track } from 'lwc';\n\nexport default class MyComponent extends LightningElement {\n  @track user = {\n    name: 'John',\n    email: 'john@example.com'\n  };\n\n  handleUpdateUser() {\n    this.user.name = 'Jane'; // Triggers re-render\n  }\n}`
				},
				{
					id: 3,
					title: '@wire Decorator',
					description: 'Reactive data provisioning with @wire.',
					keyPoints: [
						'Connects to Apex, getters, services',
						'Reactive stream of data',
						'Automatic subscriptions',
						'Error handling',
						'Conditional wiring'
					],
					codeExample: `import { LightningElement, wire } from 'lwc';\nimport getAccountList from '@salesforce/apex/AccountController.getAccountList';\n\nexport default class AccountViewer extends LightningElement {\n  @wire(getAccountList)\n  wiredAccounts({ error, data }) {\n    if (data) {\n      this.accounts = data;\n    } else if (error) {\n      console.error(error);\n    }\n  }\n}`
				},
				{
					id: 4,
					title: 'Wire with Parameters',
					description: 'Using @wire with dynamic parameters.',
					keyPoints: [
						'Reactive parameters',
						'Watching variable changes',
						'Dependent queries',
						'Performance optimization',
						'Best practices for parameters'
					],
					codeExample: `import { LightningElement, wire, track } from 'lwc';\n\nexport default class MyComponent extends LightningElement {\n  @track recordId;\n\n  @wire(getRecord, { recordId: '$recordId' })\n  wiredRecord({ error, data }) {\n    if (data) {\n      this.record = data;\n    }\n  }\n}`
				},
				{
					id: 5,
					title: 'Reactive Properties',
					description: 'Understanding reactivity in LWC.',
					keyPoints: [
						'Primitive vs complex types',
						'Mutability and immutability',
						'Object spreading for updates',
						'Array methods for updates',
						'Performance implications'
					],
					codeExample: `// DON'T DO THIS - won't trigger re-render\nthis.items[0].name = 'newName';\n\n// DO THIS - creates new reference\nthis.items = [\n  { ...this.items[0], name: 'newName' },\n  ...this.items.slice(1)\n];`
				},
				{
					id: 6,
					title: 'Property Getters and Setters',
					description: 'Advanced property handling with getters and setters.',
					keyPoints: [
						'Computed properties',
						'Side effects on property change',
						'Validation in setters',
						'Complex initialization',
						'Performance optimization'
					],
					codeExample: `export default class MyComponent extends LightningElement {\n  _firstName = '';\n  _lastName = '';\n\n  get fullName() {\n    return this._firstName + ' ' + this._lastName;\n  }\n\n  set firstName(value) {\n    this._firstName = value;\n    this.validateName();\n  }\n}`
				}
			]
		},
		templates: {
			title: 'Templates & Rendering',
			lessons: [
				{
					id: 1,
					title: 'Template Directives',
					description: 'Conditional and iterative rendering in templates.',
					keyPoints: [
						'template if:true / if:false',
						'template for:each',
						'Unique keys for lists',
						'Nested templates',
						'Performance best practices'
					],
					codeExample: `<template>\n  <!-- Conditional rendering -->\n  <template if:true={isVisible}>\n    <p>This is visible</p>\n  </template>\n\n  <!-- List rendering -->\n  <template for:each={items} for:item="item">\n    <div key={item.id}>\n      <p>{item.name}</p>\n    </div>\n  </template>\n</template>`
				},
				{
					id: 2,
					title: 'Common Template Patterns',
					description: 'Frequently used template patterns and solutions.',
					keyPoints: [
						'Loading states',
						'Error handling',
						'Empty state messaging',
						'Nested conditionals',
						'Complex data structures'
					],
					codeExample: `<template>\n  <template if:true={loading}>\n    <lightning-spinner></lightning-spinner>\n  </template>\n\n  <template if:false={loading}>\n    <template if:true={hasError}>\n      <p class="error">{errorMessage}</p>\n    </template>\n    <template if:false={hasError}>\n      <div>{data}</div>\n    </template>\n  </template>\n</template>`
				},
				{
					id: 3,
					title: 'Dynamic HTML',
					description: 'Managing dynamic HTML content in LWC.',
					keyPoints: [
						'innerHTML considerations',
						'DOMPurify for sanitization',
						'Security implications',
						'Light DOM vs Shadow DOM',
						'Alternatives to innerHTML'
					],
					codeExample: `import { LightningElement } from 'lwc';\nimport { sanitizeHtml } from 'c/sanitizationUtility';\n\nexport default class MyComponent extends LightningElement {\n  htmlContent = '<p>Safe HTML</p>';\n\n  get safeHtml() {\n    return sanitizeHtml(this.htmlContent);\n  }\n}`
				},
				{
					id: 4,
					title: 'Slot and Named Slots',
					description: 'Using slots for component composition.',
					keyPoints: [
						'Default slot',
						'Named slots',
						'Slot fallback content',
						'Testing slots',
						'Composition patterns'
					],
					codeExample: `<!-- Parent -->\n<c-card>\n  <p slot="header">Card Title</p>\n  <p>Card Body</p>\n  <p slot="footer">Card Footer</p>\n</c-card>\n\n<!-- Component Template -->\n<template>\n  <div class="card-header">\n    <slot name="header"></slot>\n  </div>\n  <div class="card-body">\n    <slot></slot>\n  </div>\n  <div class="card-footer">\n    <slot name="footer"></slot>\n  </div>\n</template>`
				}
			]
		},
		events: {
			title: 'Events & Communication',
			lessons: [
				{
					id: 1,
					title: 'Native DOM Events',
					description: 'Handling native HTML events in LWC.',
					keyPoints: [
						'Event binding syntax',
						'Event object properties',
						'Event bubbling and capturing',
						'preventDefault() and stopPropagation()',
						'Common event types'
					],
					codeExample: `export default class MyComponent extends LightningElement {\n  handleClick(event) {\n    console.log('Clicked:', event.target);\n  }\n\n  handleSubmit(event) {\n    event.preventDefault();\n    console.log('Form submitted');\n  }\n}\n\n<!-- Template -->\n<template>\n  <button onclick={handleClick}>Click Me</button>\n  <form onsubmit={handleSubmit}>\n    <input type="text" />\n  </form>\n</template>`
				},
				{
					id: 2,
					title: 'Custom Events',
					description: 'Creating and dispatching custom events.',
					keyPoints: [
						'CustomEvent constructor',
						'Event detail payload',
						'Bubbling and composed',
						'Parent-child communication',
						'Event naming conventions'
					],
					codeExample: `export default class ChildComponent extends LightningElement {\n  handleAction() {\n    this.dispatchEvent(\n      new CustomEvent('myevent', {\n        detail: { message: 'Hello Parent' },\n        bubbles: true,\n        composed: true\n      })\n    );\n  }\n}\n\n<!-- Parent -->\n<c-child onmyevent={handleChildEvent}></c-child>`
				},
				{
					id: 3,
					title: 'Parent-Child Communication',
					description: 'Best practices for component communication.',
					keyPoints: [
						'Parent to child with @api',
						'Child to parent with events',
						'Two-way binding patterns',
						'Avoid tight coupling',
						'Event delegation'
					],
					codeExample: `<!-- Parent Component -->\nexport default class ParentComponent extends LightningElement {\n  handleChildData(event) {\n    console.log(event.detail);\n  }\n}\n\n<template>\n  <c-child-component onchildevent={handleChildData}></c-child-component>\n</template>`
				},
				{
					id: 4,
					title: 'Sibling Communication',
					description: 'Communication between sibling components.',
					keyPoints: [
						'Pub/sub pattern',
						'Lightning message service',
						'Event bus approach',
						'Shared parent approach',
						'State management patterns'
					],
					codeExample: `import { publish, subscribe } from 'lightning/messageService';\nimport myMessageChannel from '@salesforce/messageChannel/MyChannel__c';\n\nexport default class MyComponent extends LightningElement {\n  connectedCallback() {\n    subscribe(\n      null,\n      myMessageChannel,\n      (message) => this.handleMessage(message)\n    );\n  }\n\n  send() {\n    publish(null, myMessageChannel, { data: 'test' });\n  }\n}`
				},
				{
					id: 5,
					title: 'Event Best Practices',
					description: 'Patterns and best practices for event handling.',
					keyPoints: [
						'Naming conventions',
						'Event granularity',
						'Error handling in events',
						'Memory leaks prevention',
						'Debouncing and throttling'
					],
					codeExample: `import { debounce } from 'c/utilityFunctions';\n\nexport default class SearchComponent extends LightningElement {\n  @track searchTerm = '';\n\n  handleSearchChange = debounce(function(event) {\n    this.searchTerm = event.target.value;\n    this.dispatchEvent(\n      new CustomEvent('search', {\n        detail: { term: this.searchTerm },\n        bubbles: true\n      })\n    );\n  }, 300);\n}`
				}
			]
		},
		apex: {
			title: 'Apex Integration',
			lessons: [
				{
					id: 1,
					title: 'Calling Apex Methods',
					description: 'Execute Apex code from LWC components.',
					keyPoints: [
						'@wire with Apex methods',
						'Imperative Apex calls',
						'Promise-based approach',
						'Error handling',
						'Callout limitations'
					],
					codeExample: `import { LightningElement, wire } from 'lwc';\nimport getAccounts from '@salesforce/apex/AccountController.getAccounts';\n\nexport default class AccountList extends LightningElement {\n  @wire(getAccounts)\n  wiredAccounts({ error, data }) {\n    if (data) {\n      this.accounts = data;\n    } else if (error) {\n      console.error('Error:', error);\n    }\n  }\n}`
				},
				{
					id: 2,
					title: 'Imperative Apex Calls',
					description: 'Call Apex methods imperatively with promises.',
					keyPoints: [
						'When to use imperative calls',
						'Promise handling',
						'Async/await syntax',
						'Loading states',
						'Error messages'
					],
					codeExample: `import { LightningElement, track } from 'lwc';\nimport updateRecord from '@salesforce/apex/RecordController.updateRecord';\n\nexport default class RecordForm extends LightningElement {\n  @track isLoading = false;\n  @track errorMessage = '';\n\n  async handleSave(recordData) {\n    this.isLoading = true;\n    try {\n      const result = await updateRecord({ record: recordData });\n      console.log('Record updated:', result);\n    } catch (error) {\n      this.errorMessage = error.body.message;\n    } finally {\n      this.isLoading = false;\n    }\n  }\n}`
				},
				{
					id: 3,
					title: 'Data Serialization',
					description: 'Handling data between LWC and Apex.',
					keyPoints: [
						'JSON serialization',
						'Date handling',
						'Complex object structures',
						'List and Map conversions',
						'Type safety'
					],
					codeExample: `// Apex\n@AuraEnabled(cacheable=true)\npublic static List<WrapperClass> getData() {\n  return new List<WrapperClass>({\n    new WrapperClass('id1', 'name1'),\n    new WrapperClass('id2', 'name2')\n  });\n}\n\npublic class WrapperClass {\n  @AuraEnabled\n  public String id;\n  @AuraEnabled\n  public String name;\n}`
				},
				{
					id: 4,
					title: 'Error Handling in Apex Integration',
					description: 'Robust error handling when calling Apex.',
					keyPoints: [
						'AuraHandledException',
						'Error event firing',
						'Validation errors',
						'Server-side validation',
						'User feedback'
					],
					codeExample: `export default class MyComponent extends LightningElement {\n  async handleAction() {\n    try {\n      const result = await apexMethod();\n    } catch (error) {\n      if (error.body && error.body.message) {\n        this.showErrorToast(error.body.message);\n      } else {\n        this.showErrorToast('An unexpected error occurred');\n      }\n    }\n  }\n\n  showErrorToast(message) {\n    this.dispatchEvent(\n      new ShowToastEvent({\n        title: 'Error',\n        message: message,\n        variant: 'error'\n      })\n    );\n  }\n}`
				},
				{
					id: 5,
					title: 'Caching and Performance',
					description: 'Optimize Apex calls with caching strategies.',
					keyPoints: [
						'Cacheable=true parameter',
						'Client-side caching',
						'Cache invalidation',
                        'When to cache',
						'Performance metrics'
					],
					codeExample: `// Efficient Apex method\n@AuraEnabled(cacheable=true)\npublic static List<Account> getActiveAccounts() {\n  return [SELECT Id, Name FROM Account WHERE Active__c = true];\n}\n\n// LWC using @wire caches automatically\n@wire(getActiveAccounts)\nwiredAccounts({ error, data }) {\n  // Data is cached and reactive\n}`
				}
			]
		},
		forms: {
			title: 'Forms & Validation',
			lessons: [
				{
					id: 1,
					title: 'Form Basics',
					description: 'Building forms with Lightning components.',
					keyPoints: [
						'lightning-input component',
						'lightning-textarea component',
						'Form structure and layout',
						'Label and help text',
						'Input types and attributes'
					],
					codeExample: `<template>\n  <lightning-card title="Contact Form">\n    <div class="slds-box">\n      <lightning-input\n        type="text"\n        label="Full Name"\n        value={fullName}\n        onchange={handleFullNameChange}>\n      </lightning-input>\n      <lightning-input\n        type="email"\n        label="Email"\n        value={email}\n        onchange={handleEmailChange}>\n      </lightning-input>\n    </div>\n  </lightning-card>\n</template>`
				},
				{
					id: 2,
					title: 'Form Validation',
					description: 'Validate form inputs before submission.',
					keyPoints: [
						'Built-in validation',
						'Custom validation',
						'Error messages',
						'checkValidity() method',
						'Real-time vs on-submit validation'
					],
					codeExample: `export default class FormComponent extends LightningElement {\n  @track formData = { name: '', email: '' };\n\n  handleSubmit() {\n    const form = this.template.querySelector('lightning-input');\n    if (!form.checkValidity()) {\n      form.reportValidity();\n      return;\n    }\n    this.submitForm();\n  }\n\n  submitForm() {\n    // Submit logic\n  }\n}`
				},
				{
					id: 3,
					title: 'Dynamic Forms',
					description: 'Create dynamic forms based on metadata or configuration.',
					keyPoints: [
						'Conditional field display',
						'Dynamic field generation',
						'Dependent fields',
						'Field visibility logic',
						'Complex form layouts'
					],
					codeExample: `export default class DynamicForm extends LightningElement {\n  @track formFields = [];\n  @track formData = {};\n\n  connectedCallback() {\n    this.loadFormConfiguration();\n  }\n\n  loadFormConfiguration() {\n    getFormMetadata()\n      .then(config => this.formFields = config)\n      .catch(error => console.error(error));\n  }\n}`
				},
				{
					id: 4,
					title: 'File Upload Forms',
					description: 'Handle file uploads in forms.',
					keyPoints: [
						'lightning-file-upload component',
						'File handling',
						'File size restrictions',
						'Multiple file uploads',
						'File type validation'
					],
					codeExample: `<template>\n  <lightning-card title="Document Upload">\n    <lightning-file-upload\n      label="Upload Files"\n      accept={acceptedFormats}\n      multiple\n      onuploadfinished={handleUploadComplete}>\n    </lightning-file-upload>\n  </lightning-card>\n</template>\n\nexport default class FileUpload extends LightningElement {\n  acceptedFormats = ['.pdf', '.doc', '.docx'];\n\n  handleUploadComplete(event) {\n    console.log('Files uploaded:', event.detail.files);\n  }\n}`
				}
			]
		},
		datatable: {
			title: 'Lightning DataTable',
			lessons: [
				{
					id: 1,
					title: 'DataTable Basics',
					description: 'Display data in lightning-datatable component.',
					keyPoints: [
						'Table structure',
						'Columns configuration',
						'Data binding',
						'Key attribute usage',
						'Basic rendering'
					],
					codeExample: `export default class DataTableExample extends LightningElement {\n  @track columns = [\n    { label: 'Name', fieldName: 'Name' },\n    { label: 'Email', fieldName: 'Email' },\n    { label: 'Phone', fieldName: 'Phone' }\n  ];\n\n  @track data = [\n    { Id: '1', Name: 'John', Email: 'john@example.com', Phone: '123456' },\n    { Id: '2', Name: 'Jane', Email: 'jane@example.com', Phone: '789012' }\n  ];\n}\n\n<!-- Template -->\n<template>\n  <lightning-datatable\n    key-field="Id"\n    data={data}\n    columns={columns}>\n  </lightning-datatable>\n</template>`
				},
				{
					id: 2,
					title: 'Advanced Column Types',
					description: 'Different column types and configurations.',
					keyPoints: [
						'Custom column types',
						'Button columns',
                        'Image display',
						'Currency and percent formatting',
						'URL and email types'
					],
					codeExample: `@track columns = [\n  { label: 'Name', fieldName: 'Link', type: 'url', typeAttributes: { label: { fieldName: 'Name' } } },\n  { label: 'Amount', fieldName: 'Amount', type: 'currency' },\n  { label: 'Percentage', fieldName: 'Percentage', type: 'percent' },\n  {\n    type: 'action',\n    typeAttributes: {\n      rowActions: [{ label: 'Edit', name: 'edit' }, { label: 'Delete', name: 'delete' }]\n    }\n  }\n];`
				},
				{
					id: 3,
					title: 'Row Actions and Selection',
					description: 'Handle row actions and multi-select.',
					keyPoints: [
						'Row selection',
						'getSelectedRows() method',
						'Row action handling',
						'Single vs multi-select',
						'Mass actions'
					],
					codeExample: `handleRowAction(event) {\n  const { action, row } = event.detail;\n  switch(action.name) {\n    case 'edit':\n      this.handleEdit(row);\n      break;\n    case 'delete':\n      this.handleDelete(row);\n      break;\n  }\n}\n\ngetSelectedRecords() {\n  const table = this.template.querySelector('lightning-datatable');\n  return table.getSelectedRows();\n}`
				},
				{
					id: 4,
					title: 'DataTable Performance',
					description: 'Optimize large dataset handling.',
					keyPoints: [
						'Pagination implementation',
						'Lazy loading',
						'Virtual scrolling',
						'Skeletal loading',
						'Memory management'
					],
					codeExample: `export default class LargeDataTable extends LightningElement {\n  @track pageData = [];\n  @track pageNumber = 1;\n  @track pageSize = 100;\n\n  loadPage() {\n    getPageData({\n      pageNumber: this.pageNumber,\n      pageSize: this.pageSize\n    }).then(data => this.pageData = data);\n  }\n}`
				}
			]
		},
		pagination: {
			title: 'Pagination & Performance',
			lessons: [
				{
					id: 1,
					title: 'Pagination Patterns',
					description: 'Implement efficient pagination strategies.',
					keyPoints: [
						'Offset pagination',
						'Cursor-based pagination',
						'Server-side vs client-side',
						'Load more pattern',
						'Infinite scroll'
					],
					codeExample: `export default class PaginationExample extends LightningElement {\n  @track records = [];\n  @track pageNumber = 1;\n  @track pageSize = 10;\n  @track totalRecords = 0;\n\n  loadPage(pageNum) {\n    this.pageNumber = pageNum;\n    getRecords({\n      limit: this.pageSize,\n      offset: (pageNum - 1) * this.pageSize\n    }).then(result => this.records = result);\n  }\n}`
				},
				{
					id: 2,
					title: 'Performance Optimization',
					description: 'Techniques to optimize component performance.',
					keyPoints: [
						'Lazy loading components',
						'Code splitting',
						'Bundle size reduction',
						'Memoization',
						'Reducing re-renders'
					],
					codeExample: `import { reduce } from 'lwc';\n\nexport default class OptimizedComponent extends LightningElement {\n  get memoizedValue() {\n    return reduce(this.expensiveComputation, this.dependency);\n  }\n\n  expensiveComputation() {\n    // Complex calculation\n  }\n}`
				},
				{
					id: 3,
					title: 'Query Optimization',
					description: 'Optimize SOQL queries for LWC.',
					keyPoints: [
						'Selective fields',
						'Limiting results',
						'Index usage',
						'Avoiding N+1 queries',
						'Query optimization tips'
					],
					codeExample: `// Good - Fetch only needed fields\nSELECT Id, Name, Email FROM Account LIMIT 100\n\n// Avoid - SELECT * can cause issues\nSELECT * FROM Account\n\n// Use relationships efficiently\nSELECT Id, Name, (SELECT Id, Name FROM Contacts) FROM Account`
				}
			]
		},
		navigation: {
			title: 'Navigation & Routing',
			lessons: [
				{
					id: 1,
					title: 'Navigation Basics',
					description: 'Navigate between pages and components.',
					keyPoints: [
						'NavigationMixin',
						'PageReference types',
						'Standard pages',
						'Record pages',
						'List views'
					],
					codeExample: `import { NavigationMixin } from 'lightning/navigation';\n\nexport default class NavExample extends NavigationMixin(LightningElement) {\n  navigateToRecord() {\n    this[NavigationMixin.Navigate]({\n      type: 'standard__recordPage',\n      attributes: {\n        recordId: this.recordId,\n        actionName: 'view'\n      }\n    });\n  }\n}`
				},
				{
					id: 2,
					title: 'URL Operations',
					description: 'Working with URL parameters and parsing.',
					keyPoints: [
						'URL state preservation',
						'Query parameters',
						'URL encoding',
						'Deep linking',
						'Navigation state'
					],
					codeExample: `import { CurrentPageReference } from 'lightning/navigation';\n\nexport default class URLHandler extends LightningElement {\n  @wire(CurrentPageReference)\n  pageRef;\n\n  connectedCallback() {\n    const urlParams = new URLSearchParams(window.location.search);\n    const recordId = urlParams.get('recordId');\n    console.log('Record ID:', recordId);\n  }\n}`
				},
				{
					id: 3,
					title: 'Component-based Routing',
					description: 'Create single-page app patterns in LWC.',
					keyPoints: [
						'Route management',
						'View switching',
						'Conditional rendering',
						'Route parameters',
                        'Back button handling'
					],
					codeExample: `export default class RouterComponent extends LightningElement {\n  @track currentView = 'home';\n\n  handleRouteChange(route) {\n    this.currentView = route;\n  }\n\n  get isHomeView() {\n    return this.currentView === 'home';\n  }\n}\n\n// Usage: navigate to different views dynamically`
				}
			]
		},
		styling: {
			title: 'Styling & CSS',
			lessons: [
				{
					id: 1,
					title: 'Lightning Design System',
					description: 'Use SLDS utilities and components.',
					keyPoints: [
						'SLDS utility classes',
						'Grid system',
						'Spacing and sizing',
						'Color palette',
						'Typography'
					],
					codeExample: `<!-- SLDS Grid System -->\n<div class="slds-grid slds-wrap">\n  <div class="slds-col slds-size_1-of-2">\n    <p class="slds-m-bottom_large">Column 1</p>\n  </div>\n  <div class="slds-col slds-size_1-of-2">\n    <p class="slds-m-bottom_large">Column 2</p>\n  </div>\n</div>`
				},
				{
					id: 2,
					title: 'CSS Variables and Theming',
					description: 'Use CSS custom properties for theming.',
					keyPoints: [
						'CSS variables',
						'Dark mode support',
						'Theme switching',
						'Inheritance',
						'Browser compatibility'
					],
					codeExample: `/* CSS File */\n:host {\n  --primary-color: #0b5394;\n  --text-color: #333;\n}\n\n.button {\n  background-color: var(--primary-color);\n  color: var(--text-color);\n}`
				},
				{
					id: 3,
					title: 'Responsive Design',
					description: 'Create responsive LWC components.',
					keyPoints: [
						'Media queries',
						'Mobile-first approach',
						'Flexbox and Grid',
						'Touch-friendly interfaces',
						'Testing responsiveness'
					],
					codeExample: `@media (max-width: 768px) {\n  .container {\n    display: flex;\n    flex-direction: column;\n  }\n\n  .item {\n    width: 100%;\n    margin-bottom: 1rem;\n  }\n}`
				},
				{
					id: 4,
					title: 'Shadow DOM and Encapsulation',
					description: 'Understand Shadow DOM in LWC.',
					keyPoints: [
						'Style encapsulation',
						'Scoped styles',
                        'Piercing Shadow DOM',
						'Performance benefits',
						'Debugging encapsulation'
					],
					codeExample: `/* LWC automatically uses Shadow DOM */\n/* Styles are scoped to component */\n\n.my-class {\n  color: red; /* Only affects this component */\n}\n\n/* Cannot affect parent or sibling components */`
				}
			]
		},
		slots: {
			title: 'Slots & Composition',
			lessons: [
				{
					id: 1,
					title: 'Slot Basics',
					description: 'Create reusable components with slots.',
					keyPoints: [
						'Default slot',
						'Slot purpose',
						'Fallback content',
						'Slot projection',
						'Composition benefits'
					],
					codeExample: `<!-- myCard Component -->\n<template>\n  <div class="card">\n    <div class="card-header">\n      <slot name="header">Default Header</slot>\n    </div>\n    <div class="card-body">\n      <slot>Default body content</slot>\n    </div>\n  </div>\n</template>`
				},
				{
					id: 2,
					title: 'Advanced Slot Patterns',
					description: 'Complex component composition patterns.',
					keyPoints: [
						'Multiple named slots',
						'Slot nesting',
						'Dynamic slots',
						'Conditional slots',
						'Testing slots'
					],
					codeExample: `<!-- Modal Component with multiple slots -->\n<template>\n  <div class="modal">\n    <div class="modal-header">\n      <slot name="header"></slot>\n    </div>\n    <div class="modal-body">\n      <slot>Default content</slot>\n    </div>\n    <div class="modal-footer">\n      <slot name="footer"></slot>\n    </div>\n  </div>\n</template>`
				},
				{
					id: 3,
					title: 'Component Composition Best Practices',
					description: 'Design patterns for composable components.',
					keyPoints: [
						'Single responsibility',
						'Composition over inheritance',
						'Reusable component libraries',
						'API design',
						'Documentation'
					],
					codeExample: `// Well-designed reusable component\nexport default class Card extends LightningElement {\n  @api title;\n  @api subtitle;\n  @api icon;\n  @api variant = 'outline';\n  // Component is flexible and reusable\n}`
				}
			]
		},
		spring2026: {
			title: 'Spring 2026 Features',
			lessons: [
				{
					id: 1,
					title: 'Enhanced Lightning Components',
					description: 'New features in Spring 2026 release.',
					keyPoints: [
						'Performance improvements',
						'New component APIs',
						'Enhanced data binding',
						'Better error handling',
						'Improved accessibility'
					],
					codeExample: `// Spring 2026 features\n// Enhanced reactivity\n@api set data(value) {\n  this._data = value;\n  // Automatic optimization\n  this.updateView();\n}`
				},
				{
					id: 2,
					title: 'Developer Tools and Debugging',
					description: 'New tools for debugging and development.',
					keyPoints: [
						'Enhanced dev console',
						'Better error messages',
						'Performance profiling',
						'Accessibility checker',
						'Testing utilities'
					],
					codeExample: `// Improved debugging\nconsole.log('LWC Debug:', this);\n// Better stack traces and error details\n// Performance metrics built-in`
				},
				{
					id: 3,
					title: 'API Enhancements',
					description: 'New APIs and enhanced existing ones.',
					keyPoints: [
						'Light DOM improvements',
						'New lifecycle hooks',
						'Enhanced @wire',
						'Better event handling',
						'Stream support'
					],
					codeExample: `// New Spring 2026 capabilities\nimport { stream } from 'lwc';\n\nexport default class NewComponent extends LightningElement {\n  @stream myDataStream;\n  // Streaming data improvements\n}`
				},
				{
					id: 4,
					title: 'TypeScript Support',
					description: 'Native TypeScript support in LWC.',
					keyPoints: [
						'Type safety',
						'Better IDE support',
						'Reduced runtime errors',
						'Migration from JS',
						'Type definitions'
					],
					codeExample: `// TypeScript LWC\nimport { LightningElement, api } from 'lwc';\n\ninterface Account {\n  Id: string;\n  Name: string;\n}\n\nexport default class AccountComponent extends LightningElement {\n  @api accounts: Account[] = [];\n}`
				}
			]
		}
	};

	connectedCallback() {
		this.loadTopicContent();
	}

	loadTopicContent() {
		const topic = this.topics[this.topicId];
		if (topic) {
			this.title = topic.title;
			this.lessonContent = topic.lessons;
		}
	}

	previousLesson() {
		if (this.currentLesson > 0) {
			this.currentLesson--;
		}
	}

	nextLesson() {
		if (this.currentLesson < this.lessonContent.length - 1) {
			this.currentLesson++;
		}
	}

	markAsComplete() {
		this.dispatchEvent(
			new CustomEvent('progressupdated', {
				detail: { topicId: this.topicId, completed: true }
			})
		);
	}

	get currentLessonData() {
		return this.lessonContent[this.currentLesson];
	}

	get isFirstLesson() {
		return this.currentLesson === 0;
	}

	get isLastLesson() {
		return this.currentLesson === this.lessonContent.length - 1;
	}

	get progressPercentage() {
		return Math.round(((this.currentLesson + 1) / this.lessonContent.length) * 100);
	}
}
