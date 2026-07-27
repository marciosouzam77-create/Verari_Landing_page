import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

interface Subscription {
  id: string;
  customerName: string;
  companyName: string;
  email: string;
  phone: string;
  plan: "Start" | "Pro" | "Premium";
  billingCycle: "monthly" | "annual";
  amount: number;
  status: "Ativa" | "Teste Grátis" | "Pendente" | "Cancelada";
  createdAt: string;
  renewalDate: string;
  stripeSessionId: string;
}

interface DemoLead {
  id: string;
  fullName: string;
  companyName: string;
  phone: string;
  email: string;
  boxCount: number;
  challenge: string;
  status: "Novo Lead" | "Em Atendimento" | "Demonstração Agendada" | "Convertido";
  createdAt: string;
}

// In-memory data store for Verari AutoSmart
let subscriptions: Subscription[] = [
  {
    id: "sub_101",
    customerName: "Carlos Eduardo Silva",
    companyName: "Auto Center Silva & Filhos",
    email: "carlos@autocentersilva.com.br",
    phone: "(11) 98877-6655",
    plan: "Pro",
    billingCycle: "annual",
    amount: 157.60,
    status: "Ativa",
    createdAt: "2026-06-15T10:30:00Z",
    renewalDate: "2027-06-15T10:30:00Z",
    stripeSessionId: "cs_test_a1b2c3d4e5f6",
  },
  {
    id: "sub_102",
    customerName: "Mariana Oliveira",
    companyName: "Oficina Express SP",
    email: "contato@oficinaexpresssp.com.br",
    phone: "(11) 97766-5544",
    plan: "Start",
    billingCycle: "monthly",
    amount: 97.00,
    status: "Ativa",
    createdAt: "2026-07-01T14:20:00Z",
    renewalDate: "2026-08-01T14:20:00Z",
    stripeSessionId: "cs_test_b2c3d4e5f6g7",
  },
  {
    id: "sub_103",
    customerName: "Roberto Mendonça",
    companyName: "Mendonça Funilaria & Pintura",
    email: "roberto@mendoncafunilaria.com.br",
    phone: "(11) 96655-4433",
    plan: "Premium",
    billingCycle: "annual",
    amount: 237.60,
    status: "Ativa",
    createdAt: "2026-05-10T09:00:00Z",
    renewalDate: "2027-05-10T09:00:00Z",
    stripeSessionId: "cs_test_c3d4e5f6g7h8",
  },
  {
    id: "sub_104",
    customerName: "Fernando Santos",
    companyName: "FS Mechanical & Performance",
    email: "fernando@fsperformance.com.br",
    phone: "(19) 95544-3322",
    plan: "Pro",
    billingCycle: "monthly",
    amount: 197.00,
    status: "Teste Grátis",
    createdAt: "2026-07-20T16:45:00Z",
    renewalDate: "2026-08-03T16:45:00Z",
    stripeSessionId: "cs_test_d4e5f6g7h8i9",
  },
  {
    id: "sub_105",
    customerName: "Juliana Rocha",
    companyName: "Centro Automotivo Alpha",
    email: "juliana@autocentralpha.com.br",
    phone: "(11) 94433-2211",
    plan: "Start",
    billingCycle: "annual",
    amount: 77.60,
    status: "Cancelada",
    createdAt: "2026-03-12T11:15:00Z",
    renewalDate: "2026-07-12T11:15:00Z",
    stripeSessionId: "cs_test_e5f6g7h8i9j0",
  },
];

let demoLeads: DemoLead[] = [
  {
    id: "lead_201",
    fullName: "Luciano Alves",
    companyName: "Alves Auto Repair",
    phone: "(11) 99123-4567",
    email: "luciano@alvesautorepair.com.br",
    boxCount: 4,
    challenge: "Organização de ordens de serviço e comunicação via WhatsApp",
    status: "Demonstração Agendada",
    createdAt: "2026-07-26T18:10:00Z",
  },
  {
    id: "lead_202",
    fullName: "Patrícia Ferreira",
    companyName: "PF Detailing & Auto Care",
    phone: "(11) 98234-5678",
    email: "patricia@pfdetailing.com.br",
    boxCount: 2,
    challenge: "Controle financeiro e comissões de mecânicos",
    status: "Novo Lead",
    createdAt: "2026-07-27T01:15:00Z",
  },
  {
    id: "lead_203",
    fullName: "Marcelo Henrique",
    companyName: "Auto Peças & Oficina Central",
    phone: "(11) 97345-6789",
    email: "marcelo@oficinacentral.com.br",
    boxCount: 8,
    challenge: "Organização de ordens de serviço e atendimento via WhatsApp",
    status: "Convertido",
    createdAt: "2026-07-24T10:00:00Z",
  },
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", app: "Verari AutoSmart", timestamp: new Date().toISOString() });
  });

  // GET Stats
  app.get("/api/stats", (req, res) => {
    const activeSubs = subscriptions.filter(s => s.status === "Ativa");
    const mrr = activeSubs.reduce((acc, curr) => {
      // normalize monthly value
      return acc + (curr.billingCycle === "annual" ? curr.amount : curr.amount);
    }, 0);

    const totalLeads = demoLeads.length;
    const convertedLeads = demoLeads.filter(l => l.status === "Convertido").length;
    const conversionRate = totalLeads > 0 ? ((convertedLeads / totalLeads) * 100).toFixed(1) : "0.0";

    res.json({
      mrr,
      activeSubscriptionsCount: activeSubs.length,
      totalSubscriptionsCount: subscriptions.length,
      totalDemoLeads: totalLeads,
      conversionRate: `${conversionRate}%`,
      whatsappNumber: "(11) 92626-6419",
      officialWebsite: "www.verari.com.br"
    });
  });

  // GET Subscriptions
  app.get("/api/subscriptions", (req, res) => {
    const { status, plan, search } = req.query;
    let filtered = [...subscriptions];

    if (status && typeof status === "string" && status !== "ALL") {
      filtered = filtered.filter(s => s.status.toLowerCase() === status.toLowerCase());
    }
    if (plan && typeof plan === "string" && plan !== "ALL") {
      filtered = filtered.filter(s => s.plan.toLowerCase() === plan.toLowerCase());
    }
    if (search && typeof search === "string") {
      const query = search.toLowerCase();
      filtered = filtered.filter(s =>
        s.customerName.toLowerCase().includes(query) ||
        s.companyName.toLowerCase().includes(query) ||
        s.email.toLowerCase().includes(query) ||
        s.phone.includes(query)
      );
    }

    res.json(filtered);
  });

  // UPDATE Subscription Status
  app.put("/api/subscriptions/:id/status", (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const sub = subscriptions.find(s => s.id === id);

    if (!sub) {
      return res.status(404).json({ error: "Assinatura não encontrada." });
    }

    sub.status = status;
    res.json({ success: true, subscription: sub });
  });

  // GET Demo Leads
  app.get("/api/demo-leads", (req, res) => {
    res.json(demoLeads);
  });

  // POST Demo Lead
  app.post("/api/demo-leads", (req, res) => {
    const { fullName, companyName, phone, email, boxCount, challenge } = req.body;

    if (!fullName || !phone) {
      return res.status(400).json({ error: "Nome e WhatsApp são obrigatórios." });
    }

    const newLead: DemoLead = {
      id: `lead_${Date.now()}`,
      fullName,
      companyName: companyName || "Oficina não informada",
      phone,
      email: email || "",
      boxCount: Number(boxCount) || 1,
      challenge: challenge || "Gestão Geral",
      status: "Novo Lead",
      createdAt: new Date().toISOString(),
    };

    demoLeads.unshift(newLead);

    // Build WhatsApp message for redirecting to (11) 92626-6419
    const rawPhone = "5511926266419";
    const textMsg = `Olá! Gostaria de agendar uma demonstração da Verari AutoSmart (www.verari.com.br).\n\n*Nome:* ${fullName}\n*Empresa:* ${companyName || 'N/I'}\n*E-mail:* ${email || 'N/I'}\n*WhatsApp:* ${phone}\n*Boxes/Elevadores:* ${boxCount || 1}\n*Desafio principal:* ${challenge || 'Melhorar gestão da oficina'}`;
    const whatsappUrl = `https://wa.me/${rawPhone}?text=${encodeURIComponent(textMsg)}`;

    res.status(201).json({
      success: true,
      lead: newLead,
      whatsappUrl,
      whatsappNumberFormatted: "(11) 92626-6419",
      message: "Demonstração solicitada com sucesso! Você será redirecionado para o WhatsApp."
    });
  });

  // UPDATE Demo Lead Status
  app.put("/api/demo-leads/:id/status", (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    const lead = demoLeads.find(l => l.id === id);

    if (!lead) {
      return res.status(404).json({ error: "Lead não encontrado." });
    }

    lead.status = status;
    res.json({ success: true, lead });
  });

  // Stripe Checkout Session Creation API
  app.post("/api/stripe/create-checkout-session", (req, res) => {
    const { plan, billingCycle, customerName, companyName, email, phone } = req.body;

    if (!plan || !["Start", "Pro", "Premium"].includes(plan)) {
      return res.status(400).json({ error: "Plano inválido selecionado." });
    }

    const cycle = billingCycle === "annual" ? "annual" : "monthly";

    // Prices matching specifications (with 20% discount on annual)
    // Monthly: Start = 97, Pro = 197, Premium = 297
    // Annual (-20%): Start = 77.60/mês, Pro = 157.60/mês, Premium = 237.60/mês
    let monthlyRate = 97;
    if (plan === "Start") monthlyRate = cycle === "annual" ? 77.60 : 97;
    if (plan === "Pro") monthlyRate = cycle === "annual" ? 157.60 : 197;
    if (plan === "Premium") monthlyRate = cycle === "annual" ? 237.60 : 297;

    const sessionId = `cs_verari_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    
    // Register pending subscription
    const newSub: Subscription = {
      id: `sub_${Date.now()}`,
      customerName: customerName || "Cliente Verari",
      companyName: companyName || "Oficina AutoSmart",
      email: email || "cliente@verari.com.br",
      phone: phone || "(11) 92626-6419",
      plan,
      billingCycle: cycle,
      amount: monthlyRate,
      status: "Ativa", // Activated immediately upon mock stripe checkout
      createdAt: new Date().toISOString(),
      renewalDate: cycle === "annual" 
        ? new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString()
        : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      stripeSessionId: sessionId,
    };

    subscriptions.unshift(newSub);

    res.json({
      success: true,
      sessionId,
      plan,
      billingCycle: cycle,
      monthlyRate,
      totalAmount: cycle === "annual" ? monthlyRate * 12 : monthlyRate,
      // Checkout confirmation page redirect URL
      checkoutUrl: `/confirmacao?session_id=${sessionId}&plan=${plan}&cycle=${cycle}`
    });
  });

  // GET Session Verification
  app.get("/api/stripe/verify-session/:sessionId", (req, res) => {
    const { sessionId } = req.params;
    const sub = subscriptions.find(s => s.stripeSessionId === sessionId);

    if (!sub) {
      return res.status(404).json({ error: "Sessão de pagamento não encontrada." });
    }

    res.json({
      valid: true,
      subscription: sub,
      stripePaymentIntent: `pi_${sessionId.replace("cs_", "")}`,
      paymentMethod: "Cartão de Crédito / PIX via Stripe",
      status: "succeeded"
    });
  });

  // Vite Middleware handling for dev and prod
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Verari AutoSmart server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
