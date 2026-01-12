# LangManus Web UI

A modern, high-quality web interface for the LangManus AI automation framework. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 💬 **Real-time Chat Interface** - Seamless streaming conversation with AI agents
- 🤖 **Agent Activity Visualization** - Live monitoring of multi-agent orchestration
- 🎨 **Modern Design** - Clean, professional interface with dark mode support
- 📱 **Responsive Layout** - Works beautifully on desktop, tablet, and mobile
- 🔄 **SSE Streaming** - Real-time server-sent events for live updates
- 📝 **Markdown Support** - Rich text rendering with syntax highlighting
- ⚙️ **Advanced Options** - Debug mode, deep thinking, and more

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Markdown**: react-markdown with GitHub Flavored Markdown

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn or pnpm
- LangManus backend running (see main project README)

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Create environment file:

```bash
cp .env.example .env.local
```

3. Configure the API URL in `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

Build for production:

```bash
npm run build
npm start
```

## Deployment on Vercel

### Quick Deploy

1. **Push your code to GitHub** (if not already done)

2. **Import to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Select the `web` directory as the root directory

3. **Configure Environment Variables**:

   Add the following environment variable in your Vercel project settings:

   | Variable | Value | Description |
   |----------|-------|-------------|
   | `NEXT_PUBLIC_API_URL` | `https://your-backend-url.com` | Your deployed LangManus backend API URL |

   **Important**: Replace `https://your-backend-url.com` with your actual backend deployment URL.

4. **Deploy**: Click "Deploy" and Vercel will build and deploy your frontend

### Backend Deployment Requirements

Your LangManus backend must be deployed and accessible via HTTPS. The backend needs these environment variables:

#### Required Backend Environment Variables

```env
# Reasoning LLM (for complex reasoning tasks)
REASONING_MODEL=qwq-plus
REASONING_API_KEY=sk-xxx
REASONING_BASE_URL=https://dashscope.aliyuncs.com/compatible-mode/v1

# Basic LLM (for straightforward tasks)
BASIC_MODEL=qwen-max-latest
BASIC_API_KEY=sk-xxx
BASIC_BASE_URL=https://dashscope.aliyuncs.com/compatible-mode/v1

# Vision-Language LLM (for image understanding)
VL_MODEL=qwen2.5-vl-72b-instruct
VL_API_KEY=sk-xxx
VL_BASE_URL=https://dashscope.aliyuncs.com/compatible-mode/v1

# Tool API Keys
TAVILY_API_KEY=tvly-xxx
JINA_API_KEY=optional  # For higher rate limits

# Application Settings
DEBUG=False
APP_ENV=production
```

### Where to Get API Keys

1. **LLM API Keys** (Qwen/QwQ models):
   - Sign up at [Alibaba Cloud DashScope](https://dashscope.aliyuncs.com/)
   - Alternative: Use OpenAI-compatible API (OpenAI, DeepSeek, etc.)

2. **Tavily API Key** (Web Search):
   - Sign up at [Tavily](https://tavily.com/)
   - Free tier available

3. **Jina API Key** (Optional - Neural Search):
   - Sign up at [Jina AI](https://jina.ai/)
   - Increases rate limits for better performance

### Recommended Backend Deployment Options

1. **Railway** - Easy deployment with PostgreSQL support
2. **Render** - Free tier available, good for Python apps
3. **Fly.io** - Global edge deployment
4. **Google Cloud Run** - Serverless container deployment
5. **AWS ECS/Fargate** - Production-grade container service

### CORS Configuration

Make sure your backend allows requests from your Vercel frontend domain. The backend should have CORS enabled for your frontend URL:

```python
# In your backend (FastAPI)
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://your-vercel-app.vercel.app"],  # Add your Vercel URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## Environment Variables Summary

### Frontend (Vercel)

Only **ONE** environment variable needed:

- `NEXT_PUBLIC_API_URL` - Your backend API URL (e.g., `https://api.langmanus.com`)

### Backend (Your Server/Container)

You need these for the LangManus backend to work:

- `REASONING_MODEL`, `REASONING_API_KEY`, `REASONING_BASE_URL` - Reasoning LLM config
- `BASIC_MODEL`, `BASIC_API_KEY`, `BASIC_BASE_URL` - Basic LLM config
- `VL_MODEL`, `VL_API_KEY`, `VL_BASE_URL` - Vision LLM config
- `TAVILY_API_KEY` - Web search API key (required)
- `JINA_API_KEY` - Neural search API key (optional)
- `DEBUG` - Set to `False` for production
- `APP_ENV` - Set to `production`

## Project Structure

```
web/
├── app/
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Main page (renders ChatContainer)
│   └── globals.css        # Global styles and CSS variables
├── components/
│   ├── ChatContainer.tsx  # Main chat interface container
│   ├── Message.tsx        # Chat message component
│   ├── AgentActivity.tsx  # Agent activity visualization
│   └── ChatInput.tsx      # Message input with options
├── services/
│   └── api.ts             # SSE streaming API client
├── types/
│   └── index.ts           # TypeScript type definitions
├── lib/
│   └── utils.ts           # Utility functions
└── public/                # Static assets
```

## API Integration

The frontend communicates with the LangManus backend via:

- **Endpoint**: `POST /api/chat/stream`
- **Protocol**: Server-Sent Events (SSE)
- **Events**:
  - `start_of_workflow` - Workflow begins
  - `start_of_agent` - Agent starts working
  - `tool_call` - Agent calls a tool
  - `message` - Streaming text/reasoning
  - `end_of_agent` - Agent completes
  - `end_of_workflow` - Final response

## Customization

### Changing Colors

Edit `app/globals.css` to customize the color scheme:

```css
:root {
  --primary: #7c3aed;  /* Purple theme */
  /* Change to your preferred color */
}
```

### Adding New Agent Types

Add new agent configurations in `components/AgentActivity.tsx`:

```typescript
const agentConfig = {
  your_agent: {
    icon: YourIcon,
    color: "text-color-600",
    bgColor: "bg-color-100",
    label: "Your Agent",
  },
  // ...
}
```

## Troubleshooting

### Backend Connection Issues

- Ensure your backend is running and accessible
- Check that `NEXT_PUBLIC_API_URL` is set correctly
- Verify CORS is properly configured on the backend

### Deployment Issues

- Make sure you selected the `web` directory as the root in Vercel
- Verify all environment variables are set in Vercel dashboard
- Check Vercel deployment logs for build errors

### Streaming Not Working

- Ensure your backend supports SSE (Server-Sent Events)
- Check browser console for errors
- Verify the backend `/api/chat/stream` endpoint is working

## Contributing

Contributions are welcome! Please read the main project's CONTRIBUTING.md for guidelines.

## License

See the main project LICENSE file.

## Support

- **Issues**: Report issues in the [main repository](https://github.com/langmanus/langmanus)
- **Discussions**: Join our community discussions
- **Documentation**: Check the main project README for backend setup

---

**Made with ❤️ by the LangManus community**
