`createRoot` lets you create a root to display React components inside a browser DOM node.

```jsx
createRoot(document.getElementById("root")).render(<h1>Hello, world!</h1>);

setInterval(() => {
  createRoot(document.getElementById("root")).render(
    <div>
      <h1>The time is</h1>
      <h2>{new Date().toLocaleTimeString()}</h2>
    </div>,
  );
}, 1000);
```
- At first `Hello, world!` will be rendered
- After two second the time will be rendered every 2 seconds and `Hello, world!` will be gone.
Reconcilation process of react:

### Ques: Why react? why not jQuery?
### Ques: Why should we create app with react? why not only with html css and js?
