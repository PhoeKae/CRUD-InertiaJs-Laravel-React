<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0" />

    {{-- for react inertia --}}
    @viteReactRefresh
    @vite('resources/js/app.jsx')
    @inertiaHead

    {{-- argon bootstrap --}}
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/argon-design-system-free@1.2.0/assets/css/argon-design-system.min.css">
    
  </head>
  <body>
    <style>
      .btn {
        font-size: 12px;
        font-weight: 600;
        border-radius: 10px;
      }
    </style>
      @inertia
  </body>
</html>