import React, { useState, useEffect, useMemo } from 'react';
import { Brain, BookOpen, Clock, AlertTriangle, CheckCircle, Circle, User, GraduationCap, Upload, Calendar, TrendingUp, Target, Zap, Coffee, Bell, FileText, Video, Link, Award, BarChart3, Users, LogOut, ChevronRight, AlertCircle, Flame, Battery, BatteryLow, BatteryMedium, Lightbulb, MessageSquare, PieChart, Activity, Search } from 'lucide-react';

// ============================================
// CONSTANTS & DATA
// ============================================
const COURSES = [
  { id: 'pds', name: 'Programming & Data Structures', credits: 15, teachHours: 7, studyHours: 8, color: '#FF6B6B' },
  { id: 'ala', name: 'Applied Linear Algebra', credits: 10, teachHours: 4, studyHours: 6, color: '#4ECDC4' },
  { id: 'opt', name: 'Introduction to Optimization', credits: 10, teachHours: 4, studyHours: 6, color: '#45B7D1' },
  { id: 'stat', name: 'Statistical Theory for Engineers', credits: 10, teachHours: 4, studyHours: 6, color: '#96CEB4' },
  { id: 'elec', name: 'Soft Power & Geopolitics', credits: 9, teachHours: 4, studyHours: 5, color: '#FFEAA7' },
];

const INITIAL_TASKS = [
  { id: 1, name: 'PDS Assignment 3', title: 'PDS Assignment 3', course: 'pds', type: 'assignment', credits: 15, dueDate: '2025-11-10', hours: 4, estimatedHours: 4, daysUntilDue: 5, status: 'pending', attachments: ['pdf'] },
  { id: 2, name: 'Linear Algebra Problem Set', title: 'Linear Algebra Problem Set', course: 'ala', type: 'assignment', credits: 10, dueDate: '2025-11-08', hours: 3, estimatedHours: 3, daysUntilDue: 3, status: 'pending', attachments: ['link', 'pdf'] },
  { id: 3, name: 'Optimization Quiz Prep', title: 'Optimization Quiz Prep', course: 'opt', type: 'resource', credits: 10, dueDate: '2025-11-13', hours: 5, estimatedHours: 5, daysUntilDue: 8, status: 'pending', attachments: [] },
  { id: 4, name: 'Statistics Practice', title: 'Statistics Practice', course: 'stat', type: 'assignment', credits: 10, dueDate: '2025-11-12', hours: 2, estimatedHours: 2, daysUntilDue: 7, status: 'completed', attachments: ['video'] },
];

const IQ_QUESTIONS = [
  { id: 1, question: "How do you find this course's difficulty level?", category: 'understanding' },
  { id: 2, question: "Rate your current stress level (1-10)", category: 'stress' },
  { id: 3, question: "How many hours can you dedicate to self-study daily?", category: 'time' },
  { id: 4, question: "How quickly do you grasp new concepts?", category: 'understanding' },
  { id: 5, question: "Rate your time management skills", category: 'management' },
];

// ============================================
// DSA IMPLEMENTATIONS
// ============================================
class PriorityQueue {
  constructor() { this.heap = []; }
  parent(i) { return Math.floor((i - 1) / 2); }
  leftChild(i) { return 2 * i + 1; }
  rightChild(i) { return 2 * i + 2; }
  swap(i, j) { [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]]; }
  insert(item) { this.heap.push(item); this.heapifyUp(this.heap.length - 1); }
  heapifyUp(i) { while (i > 0 && this.heap[this.parent(i)].priority > this.heap[i].priority) { this.swap(i, this.parent(i)); i = this.parent(i); } }
  extractMin() { if (this.heap.length === 0) return null; if (this.heap.length === 1) return this.heap.pop(); const min = this.heap[0]; this.heap[0] = this.heap.pop(); this.heapifyDown(0); return min; }
  heapifyDown(i) { let smallest = i; const l = this.leftChild(i), r = this.rightChild(i); if (l < this.heap.length && this.heap[l].priority < this.heap[smallest].priority) smallest = l; if (r < this.heap.length && this.heap[r].priority < this.heap[smallest].priority) smallest = r; if (smallest !== i) { this.swap(i, smallest); this.heapifyDown(smallest); } }
  isEmpty() { return this.heap.length === 0; }
}

class FatigueStack {
  constructor(maxSize = 7) { this.items = []; this.maxSize = maxSize; }
  push(item) { if (this.items.length >= this.maxSize) this.items.shift(); this.items.push(item); }
  getAverageFatigue() { return this.items.length === 0 ? 0 : this.items.reduce((sum, item) => sum + item.level, 0) / this.items.length; }
  detectBurnout() { const avg = this.getAverageFatigue(); const recent = this.items.slice(-3); const recentAvg = recent.length > 0 ? recent.reduce((sum, item) => sum + item.level, 0) / recent.length : 0; return { burnoutRisk: recentAvg > 7, fatigueLevel: avg, recommendation: recentAvg > 7 ? 'FORCE_BREAK' : recentAvg > 5 ? 'SUGGEST_BREAK' : 'CONTINUE' }; }
}

// ============================================
// RESTORED DSA LOGIC
// ============================================
class BST {
  constructor() { this.root = null; }
  insert(value, data) { const node = { value, data, left: null, right: null }; if (!this.root) { this.root = node; return; } this._insert(this.root, node); }
  _insert(node, newNode) { if (newNode.value < node.value) { if (!node.left) node.left = newNode; else this._insert(node.left, newNode); } else { if (!node.right) node.right = newNode; else this._insert(node.right, newNode); } }
  inOrder(node = this.root, result = []) { if (node) { this.inOrder(node.left, result); result.push({ value: node.value, data: node.data }); this.inOrder(node.right, result); } return result; }
}

const greedyHourReallocation = (tasks, availableHours, iqScore) => {
  const sorted = [...tasks].sort((a, b) => (b.credits * 10 - b.daysUntilDue) - (a.credits * 10 - a.daysUntilDue));
  const mult = iqScore > 70 ? 0.8 : iqScore > 50 ? 1.0 : 1.3;
  const alloc = []; let rem = availableHours;
  for (const t of sorted) {
    const adj = Math.ceil(t.estimatedHours * mult);
    const hrs = Math.min(adj, rem);
    if (hrs > 0) {
      // Success Probability heuristic: IQ + (Time Put In / Time Needed) - Fatigue (simulated as 0.2 factor)
      const prob = Math.min(99, Math.round((iqScore * 0.5) + (hrs / adj * 40) + (Math.random() * 10)));
      alloc.push({ ...t, allocatedHours: hrs, adjustedForIQ: adj !== t.estimatedHours, successProb: prob });
      rem -= hrs;
    }
  }
  return { allocation: alloc, unallocatedHours: rem };
};

const getWeekKey = (date) => { const d = new Date(date); return `${d.getFullYear()}-W${Math.ceil((d - new Date(d.getFullYear(), 0, 1)) / 604800000)}`; };

const detectConflicts = (workloads) => {
  const conflicts = [], weeklyA = {}, weeklyT = {}, courseWeeklyA = {};
  for (const w of workloads) {
    const k = getWeekKey(w.dueDate);
    if (w.type === 'assignment') {
      weeklyA[k] = (weeklyA[k] || 0) + 1;
      const ck = `${k}-${w.course}`;
      courseWeeklyA[ck] = (courseWeeklyA[ck] || 0) + 1;

      if (weeklyA[k] > 3) conflicts.push({ type: 'ASSIGNMENT_OVERLOAD', week: k, message: `More than 3 assignments in week ${k}`, severity: 'high' });
      if (courseWeeklyA[ck] > 1) conflicts.push({ type: 'COURSE_OVERLOAD', week: k, message: `${w.course?.toUpperCase()} exceeds 1 assignment limit in week ${k}`, severity: 'medium' });
    }
    if (w.type === 'test') {
      weeklyT[k] = (weeklyT[k] || 0) + 1;
      if (weeklyT[k] > 1) conflicts.push({ type: 'TEST_CONFLICT', week: k, message: `More than 1 test in week ${k}`, severity: 'critical' });
    }
  }
  return conflicts;
};

// ============================================
// NEW DSA: Knowledge Graph & BFS Layout
// ============================================
const COURSE_TREES = {
  pds: {
    root: 'PDS',
    adj: {
      'PDS': ['C Basics', 'Data Structures', 'Algo'],
      'C Basics': ['Pointers', 'Memory', 'File I/O'],
      'Data Structures': ['Linked Lists', 'Trees', 'Graphs'],
      'Algo': ['Sorting', 'Searching', 'Recursion'],
      'Trees': ['BST', 'AVL'], 'Graphs': ['BFS/DFS'],
      'Pointers': [], 'Memory': [], 'File I/O': [], 'Linked Lists': [], 'Sorting': [], 'Searching': [], 'Recursion': [], 'BST': [], 'AVL': [], 'BFS/DFS': []
    }
  },
  ala: {
    root: 'Linear Algebra',
    adj: {
      'Linear Algebra': ['Matrices', 'Vector Spaces', 'Eigenvalues'],
      'Matrices': ['Rank', 'Determinant', 'Inverse'],
      'Vector Spaces': ['Basis', 'Dimension', 'Subspaces'],
      'Eigenvalues': ['Diagonalization', 'SVD'],
      'Rank': [], 'Determinant': [], 'Inverse': [], 'Basis': [], 'Dimension': [], 'Subspaces': [], 'Diagonalization': [], 'SVD': []
    }
  },
  opt: {
    root: 'Optimization',
    adj: {
      'Optimization': ['Linear Prog', 'Convex Sets', 'Gradient Desc'],
      'Linear Prog': ['Simplex', 'Duality'],
      'Convex Sets': ['Hulls', 'Hyperplanes'],
      'Gradient Desc': ['Learning Rate', 'Momentum'],
      'Simplex': [], 'Duality': [], 'Hulls': [], 'Hyperplanes': [], 'Learning Rate': [], 'Momentum': []
    }
  },
  stat: {
    root: 'Statistics',
    adj: {
      'Statistics': ['Probability', 'Distributions', 'Hypothesis'],
      'Probability': ['Bayes', 'Conditional'],
      'Distributions': ['Normal', 'Binomial', 'Poisson'],
      'Hypothesis': ['T-Test', 'Chi-Square'],
      'Bayes': [], 'Conditional': [], 'Normal': [], 'Binomial': [], 'Poisson': [], 'T-Test': [], 'Chi-Square': []
    }
  },
  elec: {
    root: 'Soft Power',
    adj: {
      'Soft Power': ['Culture', 'Diplomacy', 'Influence'],
      'Culture': ['Media', 'Arts'],
      'Diplomacy': ['Treaties', 'Alliances'],
      'Influence': ['Economic', 'Political'],
      'Media': [], 'Arts': [], 'Treaties': [], 'Alliances': [], 'Economic': [], 'Political': []
    }
  }
};

const TOPIC_STATUS = {
  // Green (Revised/Mastered)
  'C Basics': 'revised', 'Pointers': 'revised', 'Matrices': 'revised', 'Probability': 'revised', 'Culture': 'revised',
  'Sorting': 'revised', 'Searching': 'revised', 'Rank': 'revised',
  // Yellow (Taught)
  'Data Structures': 'taught', 'Linked Lists': 'taught', 'Trees': 'taught', 'Vector Spaces': 'taught', 'Linear Prog': 'taught',
  'Distributions': 'taught', 'Diplomacy': 'taught', 'Simplex': 'taught',
  // Red (Not Taught - default)
};

// BFS to determine levels for rendering
const getGraphLayout = (root, adj) => {
  const levels = {};
  const queue = [{ node: root, level: 0 }];
  const visited = new Set();
  visited.add(root);

  while (queue.length > 0) {
    const { node, level } = queue.shift();
    if (!levels[level]) levels[level] = [];
    levels[level].push(node);

    (adj[node] || []).forEach(neighbor => {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push({ node: neighbor, level: level + 1 });
      }
    });
  }
  return levels;
};

const KnowledgeGraph = ({ courseId }) => {
  const treeData = COURSE_TREES[courseId] || COURSE_TREES.pds;
  const layout = useMemo(() => getGraphLayout(treeData.root, treeData.adj), [courseId]);
  const maxLevel = Math.max(...Object.keys(layout).map(Number));

  const getNodeColor = (node) => {
    const status = TOPIC_STATUS[node];
    if (status === 'revised') return '#10B981'; // Green
    if (status === 'taught') return '#F59E0B';  // Yellow
    return '#EF4444';                           // Red
  };

  return (
    <div className="animate-fade-in" style={{ width: '100%', height: 400, background: '#111118', borderRadius: '16px', position: 'relative', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)' }}>
      <h4 style={{ position: 'absolute', top: 20, left: 20, color: '#a0a0b0', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Activity size={16} /> Knowledge Graph: {COURSES.find(c => c.id === courseId)?.name}
      </h4>
      <svg width="100%" height="100%" viewBox="0 0 800 400">
        <defs>
          <linearGradient id="linkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        {Object.entries(layout).map(([level, nodes]) =>
          nodes.map((node, i) => {
            const x = (800 / (nodes.length + 1)) * (i + 1);
            const y = (350 / (maxLevel + 1)) * (parseInt(level) + 1) + 20;
            const color = getNodeColor(node);

            // Draw Connections
            const children = treeData.adj[node] || [];
            return (
              <g key={node}>
                {children.map(child => {
                  let childX, childY;
                  Object.entries(layout).forEach(([l, ns]) => {
                    const idx = ns.indexOf(child);
                    if (idx !== -1) {
                      childX = (800 / (ns.length + 1)) * (idx + 1);
                      childY = (350 / (maxLevel + 1)) * (parseInt(l) + 1) + 20;
                    }
                  });
                  if (!childX || !childY) return null; // Safe guard
                  return (
                    <line
                      key={`${node}-${child}`}
                      x1={x} y1={y} x2={childX} y2={childY}
                      stroke="url(#linkGrad)"
                      strokeWidth="2"
                      style={{ animation: 'drawLine 2s ease-out forwards 0.5s' }}
                    />
                  );
                })}

                <circle
                  cx={x} cy={y} r={6}
                  fill={color}
                  stroke={color + '44'}
                  strokeWidth="4"
                  style={{ animation: 'popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards', transformOrigin: `${x}px ${y}px`, opacity: 0 }}
                />
                <text x={x} y={y + 20} textAnchor="middle" fill="#E5E7EB" fontSize="10" className="animate-fade-in delay-500">{node}</text>
              </g>
            );
          })
        )}
      </svg>
      <div style={{ position: 'absolute', bottom: 20, right: 20, display: 'flex', gap: '1rem', fontSize: '0.75rem', color: '#6b6b7b', background: 'rgba(0,0,0,0.5)', padding: '0.5rem 1rem', borderRadius: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10B981' }} /> Revised</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: '#F59E0B' }} /> Taught</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: '#EF4444' }} /> Not Taught</div>
      </div>
    </div>
  );
};


// Utility functions
const calculateIQScore = (answers) => {
  let score = 50;
  const cats = { understanding: [], management: [], stress: [], time: [] };
  Object.entries(answers).forEach(([id, val]) => { const q = IQ_QUESTIONS.find(q => q.id === parseInt(id)); if (q) cats[q.category].push(parseInt(val)); });
  if (cats.understanding.length) score += (cats.understanding.reduce((a, b) => a + b, 0) / cats.understanding.length - 5) * 4;
  if (cats.management.length) score += (cats.management.reduce((a, b) => a + b, 0) / cats.management.length - 5) * 3;
  if (cats.stress.length) score -= (cats.stress.reduce((a, b) => a + b, 0) / cats.stress.length - 5) * 2;
  if (cats.time.length) score += cats.time.reduce((a, b) => a + b, 0) / cats.time.length;
  return Math.max(20, Math.min(100, Math.round(score)));
};

const getStudentCategory = (iq) => iq >= 75 ? { category: 'Advanced', color: '#10B981' } : iq >= 50 ? { category: 'Average', color: '#F59E0B' } : { category: 'Needs Support', color: '#EF4444' };
const getTrafficStatus = (used, total) => { const p = (used / total) * 100; return p >= 90 ? { color: '#EF4444', label: 'Red Zone' } : p >= 70 ? { color: '#F59E0B', label: 'Yellow Zone' } : { color: '#10B981', label: 'Green Zone' }; };

// ============================================
// STYLES
// ============================================
const getStyles = (theme = 'dark') => {
  const isDark = theme === 'dark';
  const colors = {
    bg: isDark ? '#0a0a0f' : '#f0f2f5',
    card: isDark ? '#1a1a24' : '#ffffff',
    text: isDark ? 'rgba(255, 255, 255, 0.9)' : '#1f2937',
    textSecondary: isDark ? '#a0a0b0' : '#6b7280',
    border: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
    primary: '#6366f1',
    sidebar: isDark ? '#111118' : '#ffffff'
  };

  return {
    colors, // Expose colors for direct usage
    app: { fontFamily: "'Space Grotesk', -apple-system, sans-serif", background: colors.bg, color: colors.text, minHeight: '100vh', transition: 'background 0.3s' },
    loginContainer: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', padding: '2rem', background: isDark ? 'linear-gradient(135deg, #0a0a0f, #111118)' : 'linear-gradient(135deg, #f0f2f5, #e0e7ff)' },
    loginCard: { background: isDark ? 'rgba(22,22,31,0.9)' : 'white', backdropFilter: 'blur(20px)', border: `1px solid ${colors.border}`, borderRadius: '24px', padding: '3rem', width: '100%', maxWidth: '480px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' },
    logoIcon: { width: 64, height: 64, color: '#6366f1', marginBottom: '1rem' },
    title: { fontSize: '2.5rem', fontWeight: 700, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '0.5rem' },
    subtitle: { color: colors.textSecondary, fontSize: '0.95rem' },
    roleCards: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '2rem' },
    roleCard: { background: colors.card, border: '2px solid transparent', borderRadius: '16px', padding: '1.5rem', cursor: 'pointer', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', transition: 'all 0.25s', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' },
    formGroup: { display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' },
    label: { fontSize: '0.9rem', color: colors.textSecondary, fontWeight: 500 },
    input: { background: isDark ? '#111118' : '#f9fafb', border: `1px solid ${colors.border}`, borderRadius: '12px', padding: '1rem', color: colors.text, fontSize: '1rem', outline: 'none' },
    btnPrimary: { background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', border: 'none', borderRadius: '12px', padding: '1rem 1.5rem', color: 'white', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', width: '100%' },
    btnSecondary: { background: colors.card, border: `1px solid ${colors.border}`, borderRadius: '12px', padding: '1rem 1.5rem', color: colors.text, fontSize: '1rem', cursor: 'pointer' },
    backBtn: { background: 'none', border: 'none', color: colors.textSecondary, cursor: 'pointer', fontSize: '0.9rem', marginBottom: '1rem', padding: 0 },
    dashboard: { display: 'flex', minHeight: '100vh' },
    sidebar: { width: 260, background: colors.sidebar, borderRight: `1px solid ${colors.border}`, display: 'flex', flexDirection: 'column', position: 'fixed', height: '100vh', zIndex: 100 },
    sidebarHeader: { padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: `1px solid ${colors.border}` },
    sidebarNav: { flex: 1, padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' },
    navBtn: { display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 1rem', background: 'transparent', border: 'none', borderRadius: '12px', color: colors.textSecondary, fontSize: '0.95rem', cursor: 'pointer', textAlign: 'left' },
    navBtnActive: { background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: 'white' },
    logoutBtn: { display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 1rem', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '12px', color: '#ef4444', fontSize: '0.95rem', cursor: 'pointer', margin: '1rem', width: 'calc(100% - 2rem)' },
    mainContent: { flex: 1, marginLeft: 260, padding: '2rem', background: colors.bg, minHeight: '100vh', color: colors.text },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' },
    iqBadge: { display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1rem', background: colors.card, border: '2px solid', borderRadius: '16px' },
    statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem' },
    statCard: { background: colors.card, borderRadius: '16px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' },
    statIcon: { width: 56, height: 56, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' },
    section: { background: colors.card, borderRadius: '16px', padding: '1.5rem', marginBottom: '2rem', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' },
    sectionTitle: { display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontSize: '1.1rem' },
    trafficLane: { display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' },
    laneLabel: { display: 'flex', alignItems: 'center', gap: '0.5rem', width: 100, fontSize: '0.9rem' },
    courseDot: { width: 10, height: 10, borderRadius: '50%' },
    laneBar: { flex: 1, height: 24, background: isDark ? '#2d2d3d' : '#e5e7eb', borderRadius: '6px', overflow: 'hidden' },
    laneFill: { height: '100%', borderRadius: '6px', transition: 'width 0.4s' },
    pathItem: { display: 'flex', gap: '1rem', marginBottom: '1.5rem' },
    pathDot: { width: 16, height: 16, borderRadius: '50%', flexShrink: 0 },
    pathLine: { width: 2, flex: 1, background: isDark ? '#2d2d3d' : '#e5e7eb', marginTop: '0.5rem' },
    pathContent: { flex: 1, background: colors.card, borderRadius: '12px', padding: '1rem' },
    fatigueBtn: { flex: 1, padding: '0.75rem', border: '2px solid', borderRadius: '12px', fontSize: '1rem', fontWeight: 600, cursor: 'pointer' },
    modal: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '2rem' },
    modalContent: { background: colors.card, borderRadius: '24px', padding: '2rem', maxWidth: 500, width: '100%', textAlign: 'center' },
    suggestion: { flex: 1, padding: '1rem', background: isDark ? '#2d2d3d' : '#f3f4f6', borderRadius: '12px' },
    uploadCard: {
      background: isDark ? 'rgba(255,255,255,0.02)' : 'white',
      border: `1px solid ${colors.border}`,
      borderRadius: '20px',
      padding: '2rem',
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '0.75rem',
      textAlign: 'center',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      position: 'relative',
      overflow: 'hidden'
    },
    hoursCard: { background: colors.card, border: '2px solid', borderRadius: '16px', padding: '1rem', textAlign: 'center' },
    supportCard: { display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: colors.card, borderRadius: '12px', marginBottom: '0.75rem' },
    avatar: { width: 40, height: 40, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'white' },
    metricCard: { flex: 1, maxWidth: 300, padding: '1.5rem', background: colors.card, borderRadius: '16px', textAlign: 'center' },
    improvementBadge: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '999px', color: '#10b981', fontWeight: 600, width: 'fit-content', margin: '0 auto' },
    heatmapCell: { height: 24, borderRadius: '6px', cursor: 'pointer', transition: 'transform 0.15s' },
  };
};

// ============================================
// COMPONENTS
// ============================================
const LoginPage = ({ onLogin, theme, toggleTheme }) => {
  const [userType, setUserType] = useState(null);
  const [credentials, setCredentials] = useState({ name: '', id: '', password: '', course: 'pds' });
  const [localTheme, setLocalTheme] = useState(theme);
  const styles = getStyles(localTheme);

  const handleSubmit = () => {
    if (userType === 'student') {
      onLogin({ type: 'student', name: credentials.name || 'Student', id: credentials.id, startQuiz: true });
    } else {
      onLogin({ type: 'professor', name: credentials.name || 'Dr. Faculty', id: credentials.id, course: credentials.course });
    }
  };

  const handleToggleTheme = () => {
    const newTheme = localTheme === 'dark' ? 'light' : 'dark';
    setLocalTheme(newTheme);
    toggleTheme(newTheme);
  };

  return (
    <div style={styles.loginContainer}>
      <div style={{ position: 'absolute', top: 20, right: 20 }}>
        <button onClick={handleToggleTheme} style={{ background: 'none', border: 'none', cursor: 'pointer', color: styles.app.color }}>
          {localTheme === 'dark' ? <Lightbulb size={24} /> : <Moon size={24} />}
        </button>
      </div>
      <div style={styles.loginCard}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <Brain style={styles.logoIcon} />
          <h1 style={styles.title}>IntelBud</h1>
          <p style={styles.subtitle}>IIT Madras Zanzibar - Smart Academic Management</p>
        </div>

        {!userType ? (
          <>
            <h2 style={{ textAlign: 'center', fontSize: '1.25rem', marginBottom: '1rem', color: styles.subtitle.color }}>Select Your Role</h2>
            <div style={styles.roleCards}>
              <div style={styles.roleCard} onClick={() => setUserType('student')} onMouseOver={e => e.currentTarget.style.borderColor = '#4ECDC4'} onMouseOut={e => e.currentTarget.style.borderColor = 'transparent'}>
                <GraduationCap size={48} color={styles.subtitle.color} />
                <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>Student</span>
                <small style={{ color: styles.subtitle.color, fontSize: '0.8rem' }}>Access personalized learning paths</small>
              </div>
              <div style={styles.roleCard} onClick={() => setUserType('professor')} onMouseOver={e => e.currentTarget.style.borderColor = '#6366f1'} onMouseOut={e => e.currentTarget.style.borderColor = 'transparent'}>
                <User size={48} color={styles.subtitle.color} />
                <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>Professor</span>
                <small style={{ color: styles.subtitle.color, fontSize: '0.8rem' }}>Manage course workload</small>
              </div>
            </div>
          </>
        ) : (
          <>
            <button style={styles.backBtn} onClick={() => setUserType(null)}>← Back to selection</button>
            <h2 style={{ fontSize: '1.5rem', textAlign: 'center', marginBottom: '1.5rem' }}>{userType === 'student' ? 'Student' : 'Professor'} Login</h2>
            <div style={styles.formGroup}>
              <label style={styles.label}>Name</label>
              <input style={styles.input} placeholder="Enter your name" value={credentials.name} onChange={e => setCredentials({ ...credentials, name: e.target.value })} />
            </div>
            {userType === 'professor' && (
              <div style={styles.formGroup}>
                <label style={styles.label}>Course Taught</label>
                <select style={styles.input} value={credentials.course} onChange={e => setCredentials({ ...credentials, course: e.target.value })}>
                  {COURSES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            )}
            <div style={styles.formGroup}>
              <label style={styles.label}>ID</label>
              <input style={styles.input} placeholder={userType === 'student' ? 'Enter Roll Number' : 'Enter Faculty ID'} value={credentials.id} onChange={e => setCredentials({ ...credentials, id: e.target.value })} />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Password</label>
              <input style={styles.input} type="password" placeholder="Enter Password" value={credentials.password} onChange={e => setCredentials({ ...credentials, password: e.target.value })} />
            </div>
            <button style={styles.btnPrimary} onClick={handleSubmit}>
              {userType === 'student' ? 'Proceed to Assessment' : 'Login'}
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

const QuizPage = ({ onComplete, theme }) => {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const q = IQ_QUESTIONS[currentQ];
  const styles = getStyles(theme);

  const handleSubmit = () => {
    const iqScore = calculateIQScore(answers);
    const category = getStudentCategory(iqScore);
    onComplete({ iqScore, category });
  };

  return (
    <div style={styles.loginContainer}>
      <div style={{ ...styles.loginCard, maxWidth: 600 }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <Brain size={48} color="#6366f1" style={{ marginBottom: '1rem' }} />
          <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>IntelBud Assessment</h2>
          <p style={{ color: styles.subtitle.color }}>Help us personalize your learning path</p>
        </div>

        <div style={{ height: 6, background: styles.input.background, borderRadius: '999px', overflow: 'hidden' }}>
          <div style={{ height: '100%', background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', borderRadius: '999px', width: `${((currentQ + 1) / IQ_QUESTIONS.length) * 100}%`, transition: 'width 0.25s' }} />
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <span style={{ display: 'block', color: '#6366f1', fontSize: '0.85rem', fontWeight: 500, marginBottom: '0.5rem' }}>Question {currentQ + 1} of {IQ_QUESTIONS.length}</span>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>{q.question}</h3>
          <input type="range" min="1" max="10" value={answers[q.id] || 5} onChange={e => setAnswers({ ...answers, [q.id]: e.target.value })} style={{ width: '100%', height: 8, WebkitAppearance: 'none', background: styles.input.background, borderRadius: '999px', outline: 'none' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', color: styles.subtitle.color }}>
            <span>Low</span>
            <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#6366f1' }}>{answers[q.id] || 5}</span>
            <span>High</span>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
          {currentQ > 0 && <button style={styles.btnSecondary} onClick={() => setCurrentQ(c => c - 1)}>Previous</button>}
          <div style={{ flex: 1 }} />
          {currentQ < IQ_QUESTIONS.length - 1 ? (
            <button style={styles.btnPrimary} onClick={() => setCurrentQ(c => c + 1)}>Next</button>
          ) : (
            <button style={styles.btnPrimary} onClick={handleSubmit}><Zap size={18} /> Complete Assessment</button>
          )}
        </div>
      </div>
    </div>
  );
};



const IntelBudMessage = ({ performance, courseId }) => {
  const messages = {
    pds: { high: "Your C pointers are flawless! 🌟 Time to tackle advanced Trees.", medium: "Data Structures act up? focus on Linked List reversals.", low: "Let's review C memory management basics. 🛡️" },
    ala: { high: "Vector Spaces master! 🚀 Eigenvalues are next.", medium: "Matrix rank is solid, but look at Determinants again.", low: "Linear Dependence is tricky. Let's practice basis vectors." },
    opt: { high: "Convex sets clearly make sense to you! Great job.", medium: "Gradient Descent is okay, check learning rates.", low: "Simplex method needs a revisit. Don't worry!" },
    stat: { high: " probability distribution wizard! 🧙‍♂️", medium: "Hypothesis testing: almost there, check p-values.", low: "Bayes Theorem is confusing. Let's break it down." },
    elec: { high: "Soft Power dynamics understood perfectly.", medium: "Diplomacy treaties: check the dates.", low: "Political influence factors need review." }
  };

  const courseMsg = messages[courseId] || { high: "Great consistency!", medium: "Keep pushing!", low: "We can improve this." };
  const msg = performance > 80 ? courseMsg.high : performance > 50 ? courseMsg.medium : courseMsg.low;

  return (
    <div className="animate-fade-in delay-200" style={{ background: 'linear-gradient(135deg, #1e1e2d, #2d2d44)', padding: '1.5rem', borderRadius: '16px', display: 'flex', gap: '1.5rem', alignItems: 'center', marginBottom: '2rem', border: '1px solid rgba(99,102,241,0.2)', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}>
      <div className="animate-bounce" style={{ width: 64, height: 64, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(99,102,241,0.4)', flexShrink: 0 }}>
        <Brain size={32} color="white" />
      </div>
      <div>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#fff' }}>IntelBud on {COURSES.find(c => c.id === courseId)?.name || 'General'}:</h3>
        <p style={{ color: '#a0a0b0', lineHeight: 1.6, margin: 0 }}>
          {msg}
        </p>
      </div>
    </div>
  );
};

const ScoreTracker = ({ theme }) => {
  const styles = getStyles(theme);

  // Mock data generator for course scores
  const getScore = (base) => Math.min(100, Math.max(40, base + Math.floor(Math.random() * 20 - 10)));

  return (
    <div className="animate-slide-up" style={styles.section}>
      <h3 style={styles.sectionTitle}><Award size={20} /> Evaluation & Scores</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        {COURSES.map((course) => (
          <div key={course.id} className="hover-scale" style={{ background: styles.colors.card, borderRadius: '16px', padding: '1.5rem', border: `1px solid ${styles.colors.border}`, overflow: 'hidden', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: course.color }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{course.name}</h4>
              <span style={{ fontSize: '0.8rem', padding: '4px 8px', borderRadius: '6px', background: course.color + '22', color: course.color, fontWeight: 600 }}>{course.id.toUpperCase()}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {['Test', 'Assignment', 'Attendance'].map((type, i) => {
                const score = getScore(i === 0 ? 75 : i === 1 ? 85 : 90); // vary base scores
                return (
                  <div key={type}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem', fontSize: '0.85rem' }}>
                      <span style={{ color: styles.label.color }}>{type}</span>
                      <span style={{ fontWeight: 600, color: score > 80 ? '#10b981' : score > 60 ? '#f59e0b' : '#ef4444' }}>{score}%</span>
                    </div>
                    <div style={{ height: 6, background: styles.app.background, borderRadius: '999px', overflow: 'hidden' }}>
                      <div style={{ width: `${score}%`, height: '100%', background: score > 80 ? '#10b981' : score > 60 ? '#f59e0b' : '#ef4444', borderRadius: '999px' }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const StudentDashboard = ({ user, onLogout, theme, tasks, updateTaskStatus }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedGraphCourse, setSelectedGraphCourse] = useState('pds');
  // Tasks are now passed from props
  const [fatigueStack] = useState(() => { const fs = new FatigueStack(); for (let i = 0; i < 5; i++) fs.push({ level: Math.floor(Math.random() * 5) + 3 }); return fs; });
  const [burnoutStatus, setBurnoutStatus] = useState(() => fatigueStack.detectBurnout());
  const [currentFatigue, setCurrentFatigue] = useState(3);
  const [showBreak, setShowBreak] = useState(false);
  const [showQuizAlert, setShowQuizAlert] = useState(false);
  const [activeStudySession, setActiveStudySession] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New Assignment Added', msg: 'Dr. Faculty posted a new "Parallel Data Structures" lecture resource.', time: '2h ago', type: 'info', icon: 'book', color: '#6366f1', read: false },
    { id: 2, title: 'Urgent Study Session', msg: 'Based on your fatigue (7.2), IntelBud rescheduled your "Quiz Prep" to 6 PM.', time: '10m ago', type: 'warn', icon: 'clock', color: '#f59e0b', read: false },
    { id: 3, title: 'Algorithm Optimization', msg: 'Success! Your completion rate hit 85%. Path efficiency increased by 4.2%.', time: '1d ago', type: 'success', icon: 'zap', color: '#10b981', read: false },
    { id: 4, title: 'Quiz 2 Preparation', msg: 'Reminder: Quiz 2 starts in 14 days. Start the practice modules today.', time: '2d ago', type: 'info', icon: 'target', color: '#6366f1', read: false }
  ]);
  const styles = getStyles(theme);

  useEffect(() => {
    // Current simulated date is Jan 29. Quiz 1 was Jan 26-28. 
    // Let's trigger an alert for Quiz 2 preparation (Feb 23-25).
    const isQuizPrepPeriod = true; // For demonstration purposes
    const hasSeenAlert = sessionStorage.getItem('quizAlertShown');

    if (isQuizPrepPeriod && !hasSeenAlert) {
      setTimeout(() => setShowQuizAlert(true), 2000);
      sessionStorage.setItem('quizAlertShown', 'true');
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const getDayProgress = () => {
    const hours = currentTime.getHours();
    const minutes = currentTime.getMinutes();

    // Study window: 17:00 (5 PM) to 00:00 (12 AM)
    const windowStart = 17;
    const windowEnd = 24;
    const totalWindowHours = windowEnd - windowStart;

    if (hours >= 0 && hours < 8) return { status: 'sleep', message: 'Time to sleep! New day starts at 8 AM 💤' };
    if (hours < windowStart) return { status: 'pre-study', message: `Study window opens in ${windowStart - hours} hours ⏳` };
    if (hours >= windowStart && hours < windowEnd) {
      const elapsed = (hours - windowStart) + (minutes / 60);
      const remaining = Math.max(0, totalWindowHours - elapsed);
      return { status: 'studying', remainingHours: remaining, total: totalWindowHours, rawHours: hours };
    }
    return { status: 'late', message: 'Study window closed. Rest up! 🌙' };
  };

  const markNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const dayProgress = getDayProgress();

  const adjustedStudyHours = useMemo(() => {
    if (currentFatigue > 7) return 3;
    if (currentFatigue > 4) return 5;
    return 7;
  }, [currentFatigue]);

  const studyPath = useMemo(() => greedyHourReallocation(tasks.filter(t => t.status === 'pending'), adjustedStudyHours, user.iqScore).allocation, [tasks, adjustedStudyHours, user.iqScore]);
  const trafficStatus = useMemo(() => { const total = COURSES.reduce((s, c) => s + c.studyHours, 0); const used = tasks.reduce((s, t) => s + t.estimatedHours, 0); return getTrafficStatus(used, total); }, [tasks]);

  const reportFatigue = (level) => {
    setCurrentFatigue(level);
    fatigueStack.push({ level });
    const s = fatigueStack.detectBurnout();
    setBurnoutStatus(s);
    if (s.recommendation === 'FORCE_BREAK') setShowBreak(true);
  };

  const hourlyTasks = useMemo(() => {
    const tasksMap = {};
    let currentHour = 17; // Start at 5 PM
    studyPath.forEach(task => {
      const hoursToAlloc = Math.ceil(task.allocatedHours);
      for (let i = 0; i < hoursToAlloc; i++) {
        if (currentHour < 24) {
          tasksMap[currentHour] = task;
          currentHour++;
        }
      }
    });
    return tasksMap;
  }, [studyPath]);

  const renderContent = () => {
    switch (activeTab) {
      case 'tasks':
        const groupedTasks = tasks.reduce((acc, task) => {
          if (!acc[task.course]) acc[task.course] = [];
          acc[task.course].push(task);
          return acc;
        }, {});

        return (
          <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={styles.section}>
              <h3 style={styles.sectionTitle}><CheckCircle size={20} /> My Active Workload</h3>
              <p style={{ color: styles.label.color, fontSize: '0.9rem', marginBottom: '1.5rem' }}>Grouped by course priority and credit hours.</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {Object.entries(groupedTasks).map(([courseId, courseTasks]) => {
                  const course = COURSES.find(c => c.id === courseId);
                  return (
                    <div key={courseId} style={{ borderLeft: `4px solid ${course?.color}`, paddingLeft: '1.5rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <div style={{ ...styles.avatar, background: course?.color, width: 32, height: 32, fontSize: '0.8rem' }}>{courseId.toUpperCase()}</div>
                          <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{course?.name}</h4>
                        </div>
                        <span style={{ fontSize: '0.85rem', color: styles.label.color }}>{courseTasks.length} {courseTasks.length === 1 ? 'Task' : 'Tasks'}</span>
                      </div>

                      <div style={{ display: 'grid', gap: '0.75rem' }}>
                        {courseTasks.map(task => (
                          <div
                            key={task.id}
                            style={{
                              ...styles.pathItem,
                              marginBottom: 0,
                              padding: '1.25rem',
                              background: task.status === 'completed' ? 'rgba(16, 185, 129, 0.05)' : styles.colors.card,
                              borderRadius: '16px',
                              alignItems: 'center',
                              border: `1px solid ${task.status === 'completed' ? '#10B981' : styles.colors.border}`,
                              opacity: task.status === 'completed' ? 0.9 : 1,
                              transition: 'all 0.3s ease',
                              cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(8px)'}
                            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateX(0)'}
                          >
                            <div style={{
                              width: 40, height: 40, borderRadius: '12px', background: task.type === 'test' ? '#ef444422' : '#6366f122',
                              display: 'flex', alignItems: 'center', justifyContent: 'center', color: task.type === 'test' ? '#ef4444' : '#6366f1'
                            }}>
                              {task.type === 'test' ? <Activity size={20} /> : <FileText size={20} />}
                            </div>

                            <div style={{ flex: 1, marginLeft: '1rem' }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <h5 style={{ fontSize: '1rem', fontWeight: 600, margin: 0 }}>{task.name}</h5>
                                {task.type === 'test' && <span style={{ fontSize: '0.7rem', padding: '2px 6px', background: '#ef444422', color: '#ef4444', borderRadius: '4px', fontWeight: 700 }}>URGENT</span>}
                              </div>
                              <div style={{ display: 'flex', gap: '1rem', marginTop: '0.25rem' }}>
                                <span style={{ fontSize: '0.8rem', color: styles.label.color, display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Clock size={12} /> {task.estimatedHours}h effort</span>
                                <span style={{ fontSize: '0.8rem', color: task.daysUntilDue < 3 ? '#ef4444' : styles.label.color, display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Calendar size={12} /> Due in {task.daysUntilDue}d</span>
                              </div>

                              {task.attachments && task.attachments.length > 0 && (
                                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.75rem' }}>
                                  {task.attachments.includes('pdf') && <div style={{ background: '#ef444415', padding: '4px 8px', borderRadius: '6px', fontSize: '0.75rem', color: '#ef4444', display: 'flex', alignItems: 'center', gap: '4px' }}><FileText size={12} /> PDF</div>}
                                  {task.attachments.includes('video') && <div style={{ background: '#10b98115', padding: '4px 8px', borderRadius: '6px', fontSize: '0.75rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}><Video size={12} /> Video</div>}
                                  {task.attachments.includes('link') && <div style={{ background: '#6366f115', padding: '4px 8px', borderRadius: '6px', fontSize: '0.75rem', color: '#6366f1', display: 'flex', alignItems: 'center', gap: '4px' }}><Link size={12} /> Link</div>}
                                </div>
                              )}
                            </div>

                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                updateTaskStatus(task.id, task.status === 'completed' ? 'pending' : 'completed');
                              }}
                              style={{
                                background: task.status === 'completed' ? '#10B981' : 'transparent',
                                border: `2px solid ${task.status === 'completed' ? '#10B981' : styles.colors.border}`,
                                borderRadius: '12px',
                                padding: '0.4rem 0.8rem',
                                color: task.status === 'completed' ? 'white' : styles.label.color,
                                fontSize: '0.8rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.4rem',
                                transition: 'all 0.2s',
                                zIndex: 2
                              }}
                              onMouseEnter={(e) => {
                                if (task.status !== 'completed') {
                                  e.currentTarget.style.borderColor = '#10B981';
                                  e.currentTarget.style.color = '#10B981';
                                }
                              }}
                              onMouseLeave={(e) => {
                                if (task.status !== 'completed') {
                                  e.currentTarget.style.borderColor = styles.colors.border;
                                  e.currentTarget.style.color = styles.label.color;
                                }
                              }}
                            >
                              {task.status === 'completed' ? <CheckCircle size={14} /> : <Circle size={14} />}
                              {task.status === 'completed' ? 'Completed' : 'Mark as Done'}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      case 'schedule':
        return (
          <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {activeStudySession && (
              <div style={{ padding: '1.5rem', background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.1))', border: '1px solid #6366f144', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ width: 50, height: 50, borderRadius: '50%', background: '#6366f1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Zap size={24} color="white" className="animate-pulse" />
                </div>
                <div style={{ flex: 1 }}>
                  <strong style={{ display: 'block', fontSize: '1.1rem', marginBottom: '0.25rem' }}>Active Quiz Prep Session</strong>
                  <p style={{ color: styles.label.color, fontSize: '0.9rem' }}>You are currently following the IntelBud optimized prep path. Stay focused!</p>
                </div>
                <button style={{ ...styles.btnSecondary, padding: '0.5rem 1rem' }} onClick={() => setActiveStudySession(false)}>End Session</button>
              </div>
            )}

            <div style={styles.section}>
              <h3 style={styles.sectionTitle}><Clock size={20} /> Daily Study Execution</h3>
              <p style={{ color: styles.label.color, fontSize: '0.9rem', marginBottom: '1.5rem' }}>Real-time schedule based on your current fatigue and IQ score.</p>

              <div style={{ height: 500, overflowY: 'auto', background: styles.app.background, borderRadius: '16px', border: `1px solid ${styles.colors.border}`, padding: '1rem' }}>
                {Array.from({ length: 24 }).map((_, hour) => {
                  const isStudyBound = hour >= 17 && hour < 24;
                  const isStudyWindow = hour >= 17 && hour < 17 + adjustedStudyHours;
                  const isCurrentHour = hour === currentTime.getHours();
                  const timeLabel = hour === 0 ? '12 AM' : hour < 12 ? `${hour} AM` : hour === 12 ? '12 PM' : `${hour - 12} PM`;
                  const task = hourlyTasks[hour];

                  let workloadColor = '#10B981';
                  let workloadLabel = 'REST';

                  if (task) {
                    if (currentFatigue > 7) { workloadColor = '#10B981'; workloadLabel = 'LOW INTENSITY'; }
                    else if (currentFatigue > 4) { workloadColor = task.type === 'test' ? '#F59E0B' : '#10B981'; workloadLabel = task.type === 'test' ? 'MODERATE' : 'STABLE'; }
                    else { workloadColor = task.type === 'test' ? '#EF4444' : task.allocatedHours >= 3 ? '#F59E0B' : '#10B981'; workloadLabel = task.type === 'test' ? 'CRITICAL' : task.allocatedHours >= 3 ? 'HEAVY' : 'OPTIMAL'; }
                  } else if (isStudyBound && !isStudyWindow) {
                    workloadColor = '#10B981'; workloadLabel = 'RECOVERY';
                  }

                  return (
                    <div key={hour} style={{
                      display: 'flex', gap: '1rem', padding: '1rem 0', borderBottom: `1px solid ${styles.colors.border}`,
                      opacity: hour < currentTime.getHours() ? 0.4 : 1,
                      position: 'relative',
                      background: isCurrentHour && activeStudySession ? 'rgba(99,102,241,0.05)' : 'transparent',
                      transition: 'background 0.3s'
                    }}>
                      {isCurrentHour && (
                        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: '#6366f1', zIndex: 10, display: 'flex', alignItems: 'center' }}>
                          <div style={{ width: 8, height: 8, background: '#6366f1', borderRadius: '50%', boxShadow: '0 0 10px #6366f1' }} />
                          <span style={{ marginLeft: '4rem', fontSize: '0.65rem', color: '#6366f1', fontWeight: 800, background: styles.app.background, padding: '0 4px' }}>{activeStudySession ? 'FOCUS MODE' : 'NOW'}</span>
                        </div>
                      )}

                      <div style={{ width: 60, fontSize: '0.8rem', color: isCurrentHour ? '#6366f1' : styles.label.color, fontWeight: isCurrentHour ? 700 : 400 }}>{timeLabel}</div>

                      <div style={{
                        flex: 1,
                        height: 54,
                        borderRadius: '12px',
                        background: task || (isStudyBound && !isStudyWindow) ? `${workloadColor}15` : hour < 8 ? 'rgba(0,0,0,0.2)' : 'transparent',
                        border: isCurrentHour && activeStudySession ? `2px solid #6366f1` : (task || (isStudyBound && !isStudyWindow) ? `1px solid ${workloadColor}44` : 'none'),
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        padding: '0 1rem',
                        transition: 'all 0.5s ease',
                        boxShadow: isCurrentHour && activeStudySession ? '0 0 15px rgba(99,102,241,0.2)' : 'none'
                      }}>
                        {task ? (
                          <>
                            <div style={{ width: 8, height: 8, borderRadius: '50%', background: workloadColor, boxShadow: `0 0 8px ${workloadColor}` }} />
                            <div style={{ flex: 1 }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{task.name}</span>
                                <span style={{ fontSize: '0.65rem', padding: '2px 6px', background: `${workloadColor}22`, color: workloadColor, borderRadius: '4px', fontWeight: 700 }}>
                                  {workloadLabel}
                                </span>
                              </div>
                              <div style={{ fontSize: '0.75rem', color: styles.label.color }}>{COURSES.find(c => c.id === task.course)?.name}</div>
                            </div>
                            {isCurrentHour && activeStudySession && <div className="animate-pulse" style={{ color: '#10B981', fontSize: '0.7rem', fontWeight: 700 }}>SESSION ACTIVE</div>}
                          </>
                        ) : isStudyBound && !isStudyWindow ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10B981' }}>
                            <Coffee size={14} /> AI-Recommended: {workloadLabel}
                          </div>
                        ) : hour < 8 ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.5 }}>
                            <Coffee size={14} /> Sleep/Recovery
                          </div>
                        ) : (
                          <span style={{ opacity: 0.4 }}>Personal Time</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );
      case 'performance':
        return (
          <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <IntelBudMessage performance={85} courseId={selectedGraphCourse} />
            <div style={styles.section}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ ...styles.sectionTitle, marginBottom: 0 }}><TrendingUp size={20} /> Performance Analytics</h3>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {COURSES.map(c => (
                    <button key={c.id} onClick={() => setSelectedGraphCourse(c.id)} style={{ padding: '0.5rem 1rem', borderRadius: '8px', border: 'none', background: selectedGraphCourse === c.id ? c.color : styles.app.background, color: selectedGraphCourse === c.id ? '#000' : styles.label.color, fontWeight: 600, cursor: 'pointer', fontSize: '0.8rem', transition: 'all 0.2s' }}>
                      {c.id.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
              <div style={styles.statsGrid}>
                <div style={styles.statCard}>
                  <div style={{ ...styles.statIcon, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)' }}><Zap size={24} /></div>
                  <div><span style={{ fontSize: '1.5rem', fontWeight: 700, display: 'block' }}>{user.iqScore}</span><span style={{ fontSize: '0.85rem', color: styles.label.color }}>Current IQ Score</span></div>
                </div>
                <div style={styles.statCard}>
                  <div style={{ ...styles.statIcon, background: 'linear-gradient(135deg, #10B981, #34D399)' }}><CheckCircle size={24} /></div>
                  <div><span style={{ fontSize: '1.5rem', fontWeight: 700, display: 'block' }}>85%</span><span style={{ fontSize: '0.85rem', color: styles.label.color }}>Completion Rate</span></div>
                </div>
              </div>
              <KnowledgeGraph courseId={selectedGraphCourse} />
            </div>
            <ScoreTracker theme={theme} />
          </div>
        );
      case 'notifications':
        return (
          <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={styles.section}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ ...styles.sectionTitle, marginBottom: 0 }}><Bell size={20} /> Latest Updates</h3>
                {notifications.some(n => !n.read) && (
                  <button
                    onClick={markAllRead}
                    style={{ background: 'none', border: 'none', color: '#6366f1', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}
                  >
                    Mark all as read
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {notifications.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '3rem', color: styles.label.color, opacity: 0.5 }}>
                    <Bell size={48} style={{ marginBottom: '1rem' }} />
                    <p>All caught up! No new notifications.</p>
                  </div>
                ) : (
                  notifications.map((n) => {
                    const iconMap = {
                      book: <BookOpen size={20} />,
                      clock: <Clock size={20} />,
                      zap: <Zap size={20} />,
                      target: <Target size={20} />
                    };

                    return (
                      <div
                        key={n.id}
                        className="hover-scale"
                        onClick={() => markNotificationRead(n.id)}
                        style={{
                          padding: '1.25rem',
                          background: n.read ? 'rgba(255, 255, 255, 0.01)' : 'rgba(255, 255, 255, 0.03)',
                          backdropFilter: 'blur(10px)',
                          borderRadius: '16px',
                          border: `1px solid ${n.read ? 'transparent' : styles.colors.border}`,
                          borderLeft: `4px solid ${n.read ? '#333' : n.color}`,
                          display: 'flex',
                          gap: '1.25rem',
                          alignItems: 'flex-start',
                          transition: 'all 0.3s ease',
                          opacity: n.read ? 0.6 : 1,
                          cursor: 'pointer',
                          position: 'relative'
                        }}
                      >
                        {!n.read && (
                          <div style={{ position: 'absolute', top: 10, right: 10, width: 8, height: 8, borderRadius: '50%', background: n.color, boxShadow: `0 0 8px ${n.color}` }} />
                        )}

                        <div style={{
                          width: 45,
                          height: 45,
                          borderRadius: '12px',
                          background: n.read ? 'rgba(255,255,255,0.05)' : `${n.color}15`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: n.read ? styles.label.color : n.color,
                          flexShrink: 0
                        }}>
                          {iconMap[n.icon]}
                        </div>

                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                            <h4 style={{ fontSize: '1rem', fontWeight: 600, margin: 0, color: n.read ? styles.label.color : 'white' }}>{n.title}</h4>
                            <span style={{ fontSize: '0.75rem', color: styles.label.color, fontWeight: 500 }}>{n.time}</span>
                          </div>
                          <p style={{ fontSize: '0.9rem', color: styles.label.color, lineHeight: 1.5, margin: 0 }}>{n.msg}</p>
                          {n.read && (
                            <span style={{ fontSize: '0.65rem', color: '#10b981', fontWeight: 700, marginTop: '0.5rem', display: 'block' }}>READ</span>
                          )}
                        </div>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteNotification(n.id);
                          }}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: styles.label.color,
                            cursor: 'pointer',
                            opacity: 0.3,
                            fontSize: '1.2rem',
                            padding: '0 0.5rem',
                            transition: 'opacity 0.2s'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                          onMouseLeave={(e) => e.currentTarget.style.opacity = '0.3'}
                        >
                          ×
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        );
      default: // Overview
        return (
          <>
            <div style={styles.statsGrid}>
              <div
                className="hover-scale animate-slide-up delay-100"
                style={{ ...styles.statCard, cursor: 'pointer' }}
                onClick={() => setActiveTab('tasks')}
              >
                <div style={{ ...styles.statIcon, background: 'linear-gradient(135deg, #FF6B6B, #FF8E8E)' }}><Target size={24} /></div>
                <div><span style={{ fontSize: '1.5rem', fontWeight: 700, display: 'block' }}>{tasks.filter(t => t.status === 'pending').length}</span><span style={{ fontSize: '0.85rem', color: styles.label.color }}>Pending Tasks</span></div>
              </div>
              <div
                className="hover-scale animate-slide-up delay-200"
                style={{
                  ...styles.statCard,
                  border: dayProgress.status === 'studying' ? '1px solid #4ECDC4' : 'none',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'pointer'
                }}
                onClick={() => setActiveTab('schedule')}
              >
                <div style={{ ...styles.statIcon, background: 'linear-gradient(135deg, #4ECDC4, #7EDDD6)' }}><Clock size={24} /></div>
                <div style={{ flex: 1 }}>
                  {dayProgress.status === 'studying' ? (
                    <>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                        <span style={{ fontSize: '1.5rem', fontWeight: 700 }}>{Math.floor(dayProgress.remainingHours)}h {Math.round((dayProgress.remainingHours % 1) * 60)}m</span>
                        <span style={{ fontSize: '0.75rem', color: styles.label.color }}>rem. / 7h</span>
                      </div>
                      <div style={{ height: 4, background: styles.app.background, borderRadius: 2, marginTop: '0.5rem', overflow: 'hidden' }}>
                        <div style={{ height: '100%', background: '#4ECDC4', width: `${(dayProgress.remainingHours / 7) * 100}%`, transition: 'width 1s' }} />
                      </div>
                    </>
                  ) : (
                    <span style={{ fontSize: '0.9rem', fontWeight: 600, color: styles.colors.primary }}>{dayProgress.message}</span>
                  )}
                  <span style={{ fontSize: '0.85rem', color: styles.label.color, display: 'block', marginTop: '0.25rem' }}>Today's Study Window</span>
                </div>
              </div>
              <div className="hover-scale animate-slide-up delay-300" style={{
                ...styles.statCard,
                background: `linear-gradient(135deg, ${styles.colors.card}, ${trafficStatus.color}15)`,
                border: `1px solid ${trafficStatus.color}44`,
                position: 'relative',
                overflow: 'hidden'
              }}>
                {trafficStatus.label === 'Green Zone' && (
                  <div className="animate-pulse" style={{
                    position: 'absolute',
                    top: -20,
                    right: -20,
                    width: 100,
                    height: 100,
                    background: `radial-gradient(circle, ${trafficStatus.color}22 0%, transparent 70%)`,
                    borderRadius: '50%'
                  }} />
                )}
                <div style={{ ...styles.statIcon, background: `linear-gradient(135deg, ${trafficStatus.color}, ${trafficStatus.color}aa)`, boxShadow: `0 4px 12px ${trafficStatus.color}44` }}>
                  <Activity size={24} className={trafficStatus.label === 'Red Zone' ? 'animate-bounce' : 'animate-pulse'} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '1.25rem', fontWeight: 700, color: trafficStatus.color }}>{trafficStatus.label}</span>
                    <div style={{ fontSize: '0.7rem', padding: '2px 6px', background: `${trafficStatus.color}22`, color: trafficStatus.color, borderRadius: '4px', fontWeight: 700 }}>LIVE</div>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: styles.label.color, margin: '0.25rem 0' }}>
                    {trafficStatus.label === 'Green Zone' ? 'Optimal conditions. You can handle more tasks! 🚀' :
                      trafficStatus.label === 'Yellow Zone' ? 'Moderate load. Prioritize core credits. ⚖️' :
                        'Critical overload! Pause new assignments. 🛑'}
                  </p>
                  <div style={{ height: 2, background: `${trafficStatus.color}22`, borderRadius: 1, marginTop: '0.5rem' }}>
                    <div style={{ height: '100%', background: trafficStatus.color, width: trafficStatus.label === 'Green Zone' ? '30%' : trafficStatus.label === 'Yellow Zone' ? '70%' : '100%', borderRadius: 1 }} />
                  </div>
                </div>
              </div>
              <div className="hover-scale animate-slide-up delay-400" style={{
                ...styles.statCard,
                background: `linear-gradient(135deg, ${styles.colors.card}, ${burnoutStatus.fatigueLevel > 7 ? '#EF444415' : burnoutStatus.fatigueLevel > 4 ? '#F59E0B15' : '#10B98115'})`,
                border: `1px solid ${burnoutStatus.fatigueLevel > 7 ? '#EF444444' : burnoutStatus.fatigueLevel > 4 ? '#F59E0B44' : '#10B98144'}`,
                position: 'relative'
              }}>
                <div style={{
                  ...styles.statIcon,
                  background: burnoutStatus.fatigueLevel > 7 ? 'linear-gradient(135deg, #EF4444, #f87171)' : burnoutStatus.fatigueLevel > 4 ? 'linear-gradient(135deg, #F59E0B, #fbbf24)' : 'linear-gradient(135deg, #10B981, #34d399)'
                }}>
                  {burnoutStatus.fatigueLevel > 7 ? <Flame size={24} className="animate-pulse" /> : burnoutStatus.fatigueLevel > 4 ? <BatteryMedium size={24} /> : <Zap size={24} className="animate-pulse" />}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>{Math.round(burnoutStatus.fatigueLevel)}/10</span>
                    <span style={{
                      fontSize: '0.7rem',
                      padding: '2px 6px',
                      borderRadius: '4px',
                      background: burnoutStatus.fatigueLevel > 7 ? '#EF444422' : burnoutStatus.fatigueLevel > 4 ? '#F59E0B22' : '#10B98122',
                      color: burnoutStatus.fatigueLevel > 7 ? '#EF4444' : burnoutStatus.fatigueLevel > 4 ? '#F59E0B' : '#10B981',
                      fontWeight: 700
                    }}>
                      {burnoutStatus.fatigueLevel > 7 ? 'BURNOUT RISK' : burnoutStatus.fatigueLevel > 4 ? 'WEARY' : 'ENERGETIC'}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: styles.label.color, marginTop: '0.25rem' }}>
                    {burnoutStatus.fatigueLevel > 7 ? 'Drop everything. You need sleep now. 😴' :
                      burnoutStatus.fatigueLevel > 4 ? 'Grab a coffee or take a 15m walk. ☕' :
                        'Optimal neural energy. Keep going! 🧠'}
                  </p>
                  <div style={{ fontSize: '0.85rem', color: styles.label.color, marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Battery size={14} /> Energy Level
                  </div>
                </div>
              </div>
            </div>

            <div className="animate-slide-up delay-300" style={styles.section}>
              <h3 style={styles.sectionTitle}><Activity size={20} /> Academic Traffic Control</h3>
              {COURSES.map((c, i) => {
                const courseTasks = tasks.filter(t => t.course === c.id);
                const used = courseTasks.reduce((s, t) => s + t.estimatedHours, 0);
                const status = getTrafficStatus(used, c.studyHours);
                return (
                  <div key={c.id} className="hover-scale" style={{ ...styles.trafficLane, transitionDelay: `${i * 50}ms` }}>
                    <div style={styles.laneLabel}><span style={{ ...styles.courseDot, background: c.color }} /><span>{c.name.split(' ')[0]}</span></div>
                    <div style={styles.laneBar}><div style={{ ...styles.laneFill, width: `${Math.min((used / c.studyHours) * 100, 100)}%`, background: status.color }} /></div>
                    <span style={{ width: 60, textAlign: 'right', fontSize: '0.85rem', color: styles.label.color, fontFamily: 'monospace' }}>{used}/{c.studyHours}h</span>
                  </div>
                );
              })}
            </div>

            <div className="animate-slide-up delay-400" style={styles.section}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ ...styles.sectionTitle, margin: 0 }}><Zap size={20} /> A* Optimized Study Path</h3>
                <div style={{ fontSize: '0.7rem', padding: '4px 8px', background: 'rgba(99,102,241,0.1)', color: '#6366f1', borderRadius: '6px', fontWeight: 700, border: '1px solid rgba(99,102,241,0.2)' }}>HEURISTIC: DIJKSTRA + GREEDY</div>
              </div>

              <div style={{ background: 'rgba(16,185,129,0.05)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: '12px', padding: '1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                  <TrendingUp size={20} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Optimal Efficiency: 94.2%</div>
                  <p style={{ fontSize: '0.8rem', color: styles.label.color, margin: 0 }}>Path minimizes fatigue-cost while maximizing credit-gain.</p>
                </div>
              </div>

              <div style={{ position: 'relative', padding: '2rem 1rem' }}>
                {/* SVG Connections Layer */}
                <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0 }}>
                  {studyPath.map((_, i) => {
                    if (i === studyPath.length - 1) return null;
                    const isLeft = i % 2 === 0;
                    const startX = isLeft ? '25%' : '75%';
                    const endX = isLeft ? '75%' : '25%';
                    const startY = `${(i / studyPath.length) * 100 + 5}%`;
                    const endY = `${((i + 1) / studyPath.length) * 100 + 5}%`;
                    return (
                      <path
                        key={`path-${i}`}
                        d={`M ${startX} ${startY} C ${startX} ${endY}, ${endX} ${startY}, ${endX} ${endY}`}
                        stroke="rgba(99,102,241,0.2)"
                        strokeWidth="2"
                        fill="none"
                        strokeDasharray="5,5"
                        className="animate-pulse"
                      />
                    );
                  })}
                </svg>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', position: 'relative', zIndex: 1 }}>
                  {studyPath.map((task, i) => {
                    const isLeft = i % 2 === 0;
                    const course = COURSES.find(c => c.id === task.course);
                    return (
                      <div key={task.id} style={{
                        display: 'flex',
                        justifyContent: isLeft ? 'flex-start' : 'flex-end',
                        width: '100%'
                      }}>
                        <div className="hover-scale" style={{
                          width: '45%',
                          background: 'rgba(255,255,255,0.03)',
                          backdropFilter: 'blur(10px)',
                          borderRadius: '20px',
                          padding: '1.25rem',
                          border: `1px solid ${course?.color}33`,
                          position: 'relative',
                          boxShadow: `0 8px 32px rgba(0,0,0,0.2)`
                        }}>
                          {/* A* Algorithm Badge */}
                          <div style={{ position: 'absolute', top: -10, [isLeft ? 'right' : 'left']: 10, background: styles.app.background, padding: '2px 8px', borderRadius: '4px', fontSize: '0.6rem', fontWeight: 800, color: course?.color, border: `1px solid ${course?.color}44` }}>
                            G:{task.estimatedHours}h | H:{(101 - task.successProb) / 10}
                          </div>

                          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <div style={{ width: 48, height: 48, borderRadius: '15px', background: `${course?.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: course?.color }}>
                              <Brain size={24} />
                            </div>
                            <div style={{ flex: 1 }}>
                              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0 }}>{task.name}</h4>
                              <div style={{ fontSize: '0.75rem', color: styles.label.color }}>{course?.name}</div>
                            </div>
                          </div>

                          <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                            <div>
                              <div style={{ fontSize: '0.65rem', color: styles.label.color, fontWeight: 700 }}>EFFICIENCY</div>
                              <div style={{ color: '#10B981', fontWeight: 800, fontSize: '0.9rem' }}>{Math.round(task.successProb * 0.95)}%</div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                              <div style={{ fontSize: '0.65rem', color: styles.label.color, fontWeight: 700 }}>SUCCESS</div>
                              <div style={{ color: '#6366f1', fontWeight: 800, fontSize: '1.1rem' }}>{task.successProb}%</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div style={{ marginTop: '2rem', padding: '1.5rem', background: styles.app.background, borderRadius: '16px', border: `1px solid ${styles.colors.border}` }}>
                <h4 style={{ fontSize: '0.9rem', color: styles.label.color, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><PieChart size={16} /> Grade Probability Board</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
                  {[
                    { grade: 'S', prob: 12, color: '#6366f1' },
                    { grade: 'A', prob: 45, color: '#10B981' },
                    { grade: 'B', prob: 33, color: '#F59E0B' },
                    { grade: 'C', prob: 10, color: '#EF4444' }
                  ].map(g => (
                    <div key={g.grade} style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: '1.5rem', fontWeight: 800, color: g.color }}>{g.prob}%</div>
                      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: styles.label.color }}>Grade {g.grade}</div>
                      <div style={{ height: 4, background: `${g.color}33`, borderRadius: 2, marginTop: '4px' }}>
                        <div style={{ height: '100%', background: g.color, width: `${g.prob}%`, borderRadius: 2 }} />
                      </div>
                    </div>
                  ))}
                </div>
                <p style={{ fontSize: '0.75rem', color: styles.label.color, marginTop: '1rem', fontStyle: 'italic' }}>*Probabilities calculated based on continuous path adherence and 11:30 AM energy metrics.</p>
              </div>
            </div>

            <div className="animate-slide-up delay-500" style={styles.section}>
              <h3 style={styles.sectionTitle}><Calendar size={20} /> Weekly Workload Distribution</h3>
              <p style={{ fontSize: '0.85rem', color: styles.label.color, marginBottom: '1.5rem' }}>Dynamic plan based on your Current Fatigue ({currentFatigue}/10)</p>

              {/* Table/Heatmap View */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.75rem', marginBottom: '1.5rem' }}>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => {
                  // Base hours adjusted by fatigue
                  const baseHours = [6, 8, 5, 9, 7][i];
                  // If fatigue is high (> 7), reduce workload by 40%
                  // If fatigue is medium (4-7), reduce by 15%
                  const adjustment = currentFatigue > 7 ? 0.6 : currentFatigue > 4 ? 0.85 : 1;
                  const hours = Math.round(baseHours * adjustment * 10) / 10;

                  const isHigh = hours > 7;
                  const isMed = hours > 4;
                  const color = isHigh ? '#EF4444' : isMed ? '#F59E0B' : '#10B981';
                  const bgColor = isHigh ? 'rgba(239,68,68,0.15)' : isMed ? 'rgba(245,158,11,0.15)' : 'rgba(16,185,129,0.15)';

                  return (
                    <div key={day} style={{ textAlign: 'center' }}>
                      <div
                        className="hover-scale"
                        style={{
                          padding: '1.5rem 0.5rem',
                          background: bgColor,
                          border: `2px solid ${color}40`,
                          borderRadius: '12px',
                          cursor: 'pointer',
                          transition: 'all 0.3s ease',
                          position: 'relative',
                          overflow: 'hidden'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = `${color}30`;
                          e.currentTarget.style.borderColor = color;
                          e.currentTarget.style.transform = 'translateY(-4px)';
                          e.currentTarget.style.boxShadow = `0 8px 16px ${color}40`;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = bgColor;
                          e.currentTarget.style.borderColor = `${color}40`;
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                      >
                        {/* Burnout/Energy Emoji Indicator */}
                        <div style={{
                          fontSize: '2rem',
                          marginBottom: '0.5rem',
                          filter: isHigh ? 'grayscale(0)' : 'none'
                        }}>
                          {isHigh ? '😫' : isMed ? '😐' : '🤩'}
                        </div>

                        {/* Hour badge */}
                        <div style={{
                          fontSize: '1.5rem',
                          fontWeight: 700,
                          color: color,
                          marginBottom: '0.5rem'
                        }}>{hours}h</div>

                        {/* Day label */}
                        <div style={{
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          color: styles.label.color,
                          opacity: 0.8
                        }}>{day}</div>

                        {/* Status indicator with burnout warning */}
                        <div style={{
                          marginTop: '0.5rem',
                          fontSize: '0.7rem',
                          color: color,
                          fontWeight: 600
                        }}>
                          {isHigh ? '⚠️ Burnout Risk' : isMed ? '📊 Moderate' : '✅ Healthy'}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Legend */}
              <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', padding: '1rem', background: styles.app.background, borderRadius: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: styles.label.color }}>
                  <div style={{ width: 12, height: 12, borderRadius: '3px', background: 'linear-gradient(135deg, #10B981, #059669)', boxShadow: '0 2px 4px #10B98140' }} />
                  <span>Safe Load (&lt;4h)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: styles.label.color }}>
                  <div style={{ width: 12, height: 12, borderRadius: '3px', background: 'linear-gradient(135deg, #F59E0B, #D97706)', boxShadow: '0 2px 4px #F59E0B40' }} />
                  <span>Moderate (4-7h)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: styles.label.color }}>
                  <div style={{ width: 12, height: 12, borderRadius: '3px', background: 'linear-gradient(135deg, #EF4444, #DC2626)', boxShadow: '0 2px 4px #EF444440' }} />
                  <span>Overload (&gt;7h)</span>
                </div>
              </div>
            </div>

            <div style={styles.section}>
              <h3 style={styles.sectionTitle}><Clock size={20} /> 24-Hour Adaptive Timetable</h3>
              <p style={{ color: styles.label.color, fontSize: '0.9rem', marginBottom: '1.5rem' }}>Your daily routine synced with IntelBud's study window (5 PM - 12 AM).</p>

              <div style={{ height: 400, overflowY: 'auto', background: styles.app.background, borderRadius: '16px', border: `1px solid ${styles.colors.border}`, padding: '1rem' }}>
                {Array.from({ length: 24 }).map((_, hour) => {
                  const isStudyBound = hour >= 17 && hour < 24;
                  const isStudyWindow = hour >= 17 && hour < 17 + adjustedStudyHours;
                  const isCurrentHour = hour === currentTime.getHours();
                  const timeLabel = hour === 0 ? '12 AM' : hour < 12 ? `${hour} AM` : hour === 12 ? '12 PM' : `${hour - 12} PM`;

                  const task = hourlyTasks[hour];

                  // MOOD-DRIVEN COLOR LOGIC:
                  // High Fatigue (>7) -> "Easy Recovery" (Mostly Green)
                  // Medium Fatigue (4-7) -> "Moderate Stability" (Mix)
                  // Low Fatigue (1-3) -> "High Energy" (Actual Intensity/Red/Yellow)

                  let workloadColor = '#10B981'; // Default to Green (Safe/Rest)
                  let workloadLabel = 'REST';

                  if (task) {
                    if (currentFatigue > 7) {
                      workloadColor = '#10B981'; // Forced Green for burnout
                      workloadLabel = 'LOW INTENSITY';
                    } else if (currentFatigue > 4) {
                      workloadColor = task.type === 'test' ? '#F59E0B' : '#10B981';
                      workloadLabel = task.type === 'test' ? 'MODERATE' : 'STABLE';
                    } else {
                      workloadColor = task.type === 'test' ? '#EF4444' : task.allocatedHours >= 3 ? '#F59E0B' : '#10B981';
                      workloadLabel = task.type === 'test' ? 'CRITICAL' : task.allocatedHours >= 3 ? 'HEAVY' : 'OPTIMAL';
                    }
                  } else if (isStudyBound && !isStudyWindow) {
                    // This is the extra time cleared because the student is tired
                    workloadColor = '#10B981';
                    workloadLabel = 'RECOVERY';
                  }

                  return (
                    <div key={hour} style={{ display: 'flex', gap: '1rem', padding: '0.75rem 0', borderBottom: `1px solid ${styles.colors.border}`, opacity: hour < currentTime.getHours() ? 0.4 : 1, position: 'relative' }}>
                      {isCurrentHour && (
                        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: '#6366f1', zIndex: 10, display: 'flex', alignItems: 'center' }}>
                          <div style={{ width: 8, height: 8, background: '#6366f1', borderRadius: '50%', boxShadow: '0 0 10px #6366f1' }} />
                          <span style={{ marginLeft: '4rem', fontSize: '0.65rem', color: '#6366f1', fontWeight: 800, background: styles.app.background, padding: '0 4px' }}>NOW</span>
                        </div>
                      )}

                      <div style={{ width: 60, fontSize: '0.8rem', color: isCurrentHour ? '#6366f1' : styles.label.color, fontWeight: isCurrentHour ? 700 : 400 }}>{timeLabel}</div>

                      <div style={{
                        flex: 1,
                        height: 48,
                        borderRadius: '12px',
                        background: task || (isStudyBound && !isStudyWindow) ? `${workloadColor}15` : hour < 8 ? 'rgba(0,0,0,0.2)' : 'transparent',
                        border: task || (isStudyBound && !isStudyWindow) ? `1px solid ${workloadColor}44` : 'none',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1rem',
                        padding: '0 1rem',
                        transition: 'all 0.5s ease'
                      }}>
                        {task ? (
                          <>
                            <div style={{ width: 8, height: 8, borderRadius: '50%', background: workloadColor, boxShadow: `0 0 8px ${workloadColor}` }} />
                            <div style={{ flex: 1 }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{task.name}</span>
                                <span style={{ fontSize: '0.65rem', padding: '2px 6px', background: `${workloadColor}22`, color: workloadColor, borderRadius: '4px', fontWeight: 700 }}>
                                  {workloadLabel}
                                </span>
                              </div>
                              <div style={{ fontSize: '0.7rem', color: styles.label.color }}>{COURSES.find(c => c.id === task.course)?.name}</div>
                            </div>
                          </>
                        ) : isStudyBound && !isStudyWindow ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10B981' }}>
                            <Coffee size={14} /> AI-Recommended: {workloadLabel}
                          </div>
                        ) : hour < 8 ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: 0.5 }}>
                            <Coffee size={14} /> Sleep/Recovery
                          </div>
                        ) : (
                          <span style={{ opacity: 0.4 }}>Personal Time</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={styles.section}>
              <h3 style={styles.sectionTitle}><Coffee size={20} /> How are you feeling right now?</h3>
              <p style={{ color: styles.label.color, fontSize: '0.9rem', marginBottom: '1rem' }}>Updating your fatigue level adjusts the entire weekly timetable.</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(level => (
                  <button key={level} className="hover-scale" style={{ ...styles.fatigueBtn, minWidth: '45px', background: level <= 3 ? 'rgba(16,185,129,0.1)' : level <= 6 ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)', color: level <= 3 ? '#10b981' : level <= 6 ? '#f59e0b' : '#ef4444', borderColor: level <= 3 ? 'rgba(16,185,129,0.3)' : level <= 6 ? 'rgba(245,158,11,0.3)' : 'rgba(239,68,68,0.3)' }} onClick={() => reportFatigue(level)}>
                    <span style={{ fontSize: '1rem', display: 'block' }}>{level <= 3 ? '🤩' : level <= 6 ? '😐' : '😫'}</span>
                    <span style={{ fontSize: '0.75rem' }}>{level}</span>
                  </button>
                ))}
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div style={styles.dashboard}>
      <aside style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <Brain size={32} color="#6366f1" />
          <span style={{ fontSize: '1.25rem', fontWeight: 700, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>IntelBud</span>
        </div>
        <nav style={styles.sidebarNav}>
          <button style={activeTab === 'overview' ? { ...styles.navBtn, ...styles.navBtnActive } : styles.navBtn} onClick={() => setActiveTab('overview')}><PieChart size={20} /> Overview</button>
          <button style={activeTab === 'tasks' ? { ...styles.navBtn, ...styles.navBtnActive } : styles.navBtn} onClick={() => setActiveTab('tasks')}><CheckCircle size={20} /> My Tasks</button>
          <button style={activeTab === 'schedule' ? { ...styles.navBtn, ...styles.navBtnActive } : styles.navBtn} onClick={() => setActiveTab('schedule')}><Calendar size={20} /> Schedule</button>
          <button style={activeTab === 'performance' ? { ...styles.navBtn, ...styles.navBtnActive } : styles.navBtn} onClick={() => setActiveTab('performance')}><TrendingUp size={20} /> Performance</button>
          <button style={activeTab === 'notifications' ? { ...styles.navBtn, ...styles.navBtnActive } : styles.navBtn} onClick={() => setActiveTab('notifications')}><Bell size={20} /> Notifications</button>
        </nav>
        <button style={styles.logoutBtn} onClick={onLogout}><LogOut size={20} /> Logout</button>
      </aside>

      <main style={styles.mainContent}>
        <header style={styles.header}>
          <div>
            <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Welcome back, {user.name.split(' ')[0]}! 🚀</h1>
            <p style={{ color: styles.label.color }}>{activeTab === 'overview' ? "Here's your personalized study guide for today" : 'Manage your academic life'}</p>
          </div>
          <div style={{ ...styles.iqBadge, borderColor: user.category.color }}>
            <Lightbulb size={18} color={user.category.color} />
            <span>IQ Score: {user.iqScore}</span>
            <span style={{ fontWeight: 600, marginLeft: '0.5rem', color: user.category.color }}>{user.category.category}</span>
          </div>
        </header>

        {burnoutStatus.burnoutRisk && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '1rem', background: 'linear-gradient(135deg, rgba(239,68,68,0.15), rgba(239,68,68,0.05))', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '16px', marginBottom: '2rem' }}>
            <Flame size={24} color="#ef4444" />
            <div style={{ flex: 1 }}>
              <strong style={{ display: 'block', color: '#ef4444', marginBottom: '0.25rem' }}>Burnout Risk Detected!</strong>
              <p style={{ fontSize: '0.9rem', color: '#a0a0b0' }}>Your fatigue levels have been high. IntelBud recommends taking a break.</p>
            </div>
            <button style={{ background: '#ef4444', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '12px', color: 'white', fontWeight: 600, cursor: 'pointer' }} onClick={() => setShowBreak(true)}>Take a Break</button>
          </div>
        )}

        {renderContent()}
      </main>

      {showQuizAlert && (
        <div style={styles.modal}>
          <div className="animate-pop-in" style={{ ...styles.modalContent, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 6, background: 'linear-gradient(90deg, #ef4444, #6366f1)' }} />
            <div style={{ width: 80, height: 80, background: 'rgba(99,102,241,0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
              <AlertCircle size={40} color="#6366f1" className="animate-pulse" />
            </div>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>Quiz Week is Approaching! 🎯</h2>
            <p style={{ color: styles.label.color, lineHeight: 1.6, marginBottom: '2rem', textAlign: 'center' }}>
              IntelBud has detected that **Quiz 2** starts in 2 weeks. It's time to shift focus from assignments to revision modules and practice papers.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <button style={styles.btnPrimary} onClick={() => { setShowQuizAlert(false); setActiveTab('schedule'); setActiveStudySession(true); }}>
                Let's Start Studying! ✍️
              </button>
              <button style={{ ...styles.btnSecondary, border: 'none' }} onClick={() => setShowQuizAlert(false)}>
                Maybe Later
              </button>
            </div>
          </div>
        </div>
      )}

      {
        showBreak && (
          <div style={styles.modal}>
            <div style={styles.modalContent}>
              <Coffee size={64} color="#f59e0b" style={{ marginBottom: '1rem' }} />
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>Time for a Break!</h2>
              <p style={{ color: '#a0a0b0', marginBottom: '1.5rem' }}>IntelBud has detected high fatigue levels. Taking regular breaks improves productivity and retention.</p>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={styles.suggestion}><span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.5rem' }}>🚶</span><p style={{ fontSize: '0.85rem', color: '#a0a0b0' }}>Take a 15-minute walk</p></div>
                <div style={styles.suggestion}><span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.5rem' }}>💧</span><p style={{ fontSize: '0.85rem', color: '#a0a0b0' }}>Hydrate yourself</p></div>
                <div style={styles.suggestion}><span style={{ fontSize: '2rem', display: 'block', marginBottom: '0.5rem' }}>🧘</span><p style={{ fontSize: '0.85rem', color: '#a0a0b0' }}>Try 5 min breathing</p></div>
              </div>
              <button style={styles.btnPrimary} onClick={() => setShowBreak(false)}>I'll take a break</button>
            </div>
          </div>
        )
      }
    </div >
  );
};

const Toast = ({ message, type, onClose, action, onAction }) => (
  <div className="animate-slide-up" style={{ position: 'fixed', top: 20, right: 20, display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '1rem', borderRadius: '12px', background: type === 'error' ? 'rgba(239,68,68,0.95)' : '#16161f', border: `1px solid ${type === 'error' ? '#ef4444' : 'rgba(255,255,255,0.1)'}`, backdropFilter: 'blur(12px)', boxShadow: '0 8px 32px rgba(0,0,0,0.5)', zIndex: 1000, maxWidth: 300 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
      {type === 'error' ? <AlertTriangle size={20} color="white" /> : <CheckCircle size={20} color="#10b981" />}
      <p style={{ fontSize: '0.9rem', margin: 0, color: 'white', flex: 1 }}>{message}</p>
      <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', padding: 0 }}><span style={{ fontSize: '1.2rem' }}>×</span></button>
    </div>
    {action && (
      <button
        onClick={() => { onAction(); onClose(); }}
        style={{ marginTop: '0.5rem', background: 'rgba(255,255,255,0.1)', border: 'none', padding: '6px 12px', borderRadius: '6px', color: 'white', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' }}
      >
        {action}
      </button>
    )}
  </div>
);

const QuizAlertModal = ({ onClose, onPrepare, theme }) => {
  const styles = getStyles(theme);
  return (
    <div style={styles.modal}>
      <div style={styles.modalContent}>
        <div style={{ textAlign: 'center', padding: '1rem' }}>
          <Target size={48} color="#6366f1" className="animate-pulse" style={{ marginBottom: '1rem' }} />
          <h2 style={{ marginBottom: '0.5rem' }}>Upcoming Quiz Week</h2>
          <p style={{ color: styles.colors.textSecondary, marginBottom: '2rem' }}>IntelBud has detected that Quiz Week 2 is approaching. Please ensure all preparation materials are uploaded by Feb 15.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button style={{ ...styles.btnSecondary, flex: 1 }} onClick={onClose}>Got it!</button>
            <button style={{ ...styles.btnPrimary, flex: 1 }} onClick={() => { onPrepare(); onClose(); }}>Prepare for Exam</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProfessorCalendar = ({ workloads, theme, addTask, updateTask, deleteTask, showToast }) => {
  const [view, setView] = useState('month');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskForm, setTaskForm] = useState({ name: '', hours: 2, type: 'personal' });
  const styles = getStyles(theme);

  // Helper to get days in month
  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const startDay = getFirstDayOfMonth(year, month);

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Filter workloads for specific date
  const getWorkloadsForDate = (d, m, y) => {
    return workloads.filter(w => {
      const wDate = new Date(w.dueDate);
      return wDate.getDate() === d && wDate.getMonth() === m && wDate.getFullYear() === y;
    });
  };

  const selectedDayTasks = getWorkloadsForDate(selectedDate.getDate(), selectedDate.getMonth(), selectedDate.getFullYear());

  const handleSaveTask = () => {
    if (!taskForm.name) return;

    if (editingTask) {
      updateTask({ ...editingTask, name: taskForm.name, hours: taskForm.hours });
      showToast("Personal task updated successfully");
    } else {
      const newTask = {
        id: Date.now(),
        name: taskForm.name,
        title: taskForm.name,
        course: 'personal',
        type: 'personal',
        dueDate: selectedDate.toISOString().split('T')[0],
        hours: taskForm.hours,
        status: 'pending'
      };
      addTask(newTask);
      showToast("Personal task added to calendar");
    }
    setShowTaskModal(false);
    setEditingTask(null);
    setTaskForm({ name: '', hours: 2, type: 'personal' });
  };

  return (
    <div className="animate-slide-up" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '2rem' }}>
      {/* Calendar Grid */}
      <div style={styles.section}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h3 style={{ ...styles.sectionTitle, marginBottom: '0.25rem' }}><Calendar size={20} /> {monthNames[month]} {year}</h3>
            <p style={{ margin: 0, fontSize: '0.85rem', color: styles.label.color }}>Academic Schedule Visualization</p>
          </div>
          <div style={{ display: 'flex', background: styles.app.background, borderRadius: '8px', padding: '4px', border: `1px solid ${styles.colors.border}` }}>
            <button
              onClick={() => setView('month')}
              style={{ padding: '6px 16px', border: 'none', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 600, background: view === 'month' ? '#6366f1' : 'transparent', color: view === 'month' ? 'white' : styles.label.color, cursor: 'pointer' }}
            >
              Month
            </button>
            <button
              onClick={() => setView('week')}
              style={{ padding: '6px 16px', border: 'none', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 600, background: view === 'week' ? '#6366f1' : 'transparent', color: view === 'week' ? 'white' : styles.label.color, cursor: 'pointer' }}
            >
              Week
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.5rem' }}>
          {weekDays.map(day => (
            <div key={day} style={{ textAlign: 'center', fontSize: '0.8rem', fontWeight: 700, color: styles.label.color, padding: '0.5rem 0' }}>{day}</div>
          ))}

          {Array.from({ length: view === 'month' ? 42 : 7 }).map((_, i) => {
            const dayNum = view === 'month' ? i - startDay + 1 : (selectedDate.getDate() - selectedDate.getDay() + i);
            const isCurrentMonth = view === 'month' ? (dayNum > 0 && dayNum <= daysInMonth) : true;
            const currentYear = view === 'month' ? year : selectedDate.getFullYear();
            const currentMonth = view === 'month' ? month : selectedDate.getMonth();

            const isSelected = isCurrentMonth && dayNum === selectedDate.getDate();
            const dateTasks = isCurrentMonth ? getWorkloadsForDate(dayNum, currentMonth, currentYear) : [];

            return (
              <div
                key={view + i}
                onClick={() => isCurrentMonth && setSelectedDate(new Date(currentYear, currentMonth, dayNum))}
                className={isCurrentMonth ? "hover-scale" : ""}
                style={{
                  minHeight: view === 'month' ? '80px' : '150px',
                  padding: '0.5rem',
                  background: isSelected ? 'rgba(99,102,241,0.1)' : (isCurrentMonth ? styles.colors.card : 'transparent'),
                  border: `1px solid ${isSelected ? '#6366f1' : (isCurrentMonth ? styles.colors.border : 'transparent')}`,
                  borderRadius: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                  opacity: isCurrentMonth ? 1 : 0.3,
                  cursor: isCurrentMonth ? 'pointer' : 'default',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: isSelected ? 800 : 500, color: isSelected ? '#6366f1' : 'white' }}>
                    {isCurrentMonth ? dayNum : ""}
                  </span>
                  {view === 'week' && isCurrentMonth && (
                    <span style={{ fontSize: '0.65rem', color: styles.label.color }}>{weekDays[i]}</span>
                  )}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  {dateTasks.slice(0, 3).map((task, tidx) => (
                    <div key={tidx} style={{
                      fontSize: '0.65rem',
                      padding: '2px 4px',
                      borderRadius: '4px',
                      background: (COURSES.find(c => c.id === task.course)?.color || '#6366f1') + '33',
                      color: COURSES.find(c => c.id === task.course)?.color,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      borderLeft: `2px solid ${COURSES.find(c => c.id === task.course)?.color}`
                    }}>
                      {task.name}
                    </div>
                  ))}
                  {dateTasks.length > 3 && (
                    <span style={{ fontSize: '0.6rem', color: styles.label.color, paddingLeft: '4px' }}>+{dateTasks.length - 3} more</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Side Panel: Daily To-Do List */}
      <div style={styles.section}>
        <div style={{ marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: `1px solid ${styles.colors.border}` }}>
          <h4 style={{ margin: 0, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileText size={18} color="#6366f1" /> Daily Agenda
          </h4>
          <span style={{ fontSize: '0.8rem', color: styles.label.color }}>{selectedDate.toDateString()}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {selectedDayTasks.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem', background: 'rgba(255,255,255,0.01)', borderRadius: '16px', border: `1px dashed ${styles.colors.border}` }}>
              <Coffee size={32} color={styles.label.color} style={{ marginBottom: '1rem', opacity: 0.5 }} />
              <p style={{ margin: 0, fontSize: '0.9rem', color: styles.label.color }}>No lectures or deadlines for this day. Time to catch up on research!</p>
            </div>
          ) : (
            selectedDayTasks.map((task, idx) => (
              <div key={idx} className="hover-scale" style={{
                padding: '1rem',
                background: 'rgba(255,255,255,0.03)',
                borderRadius: '16px',
                border: `1px solid ${styles.colors.border}`,
                borderLeft: `4px solid ${task.course === 'personal' ? '#8b5cf6' : (COURSES.find(c => c.id === task.course)?.color || '#6366f1')}`,
                position: 'relative'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: task.course === 'personal' ? '#8b5cf6' : COURSES.find(c => c.id === task.course)?.color, textTransform: 'uppercase' }}>
                    {task.course === 'personal' ? 'Personal' : COURSES.find(c => c.id === task.course)?.name.split(' ')[0]}
                  </span>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button onClick={() => { setEditingTask(task); setTaskForm({ name: task.name, hours: task.hours }); setShowTaskModal(true); }} style={{ background: 'none', border: 'none', color: styles.label.color, cursor: 'pointer' }}><Zap size={14} /></button>
                    <button onClick={() => { deleteTask(task.id); showToast("Task removed", "info"); }} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}><LogOut size={14} style={{ transform: 'rotate(90deg)' }} /></button>
                  </div>
                </div>
                <h5 style={{ margin: '0 0 0.75rem 0', fontSize: '0.95rem' }}>{task.name}</h5>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', color: styles.label.color }}>
                    <Clock size={14} /> {task.hours}h {task.course === 'personal' ? 'Duration' : 'Prep'}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', color: '#10b981' }}>
                    <CheckCircle size={14} /> Ready
                  </div>
                </div>
              </div>
            ))
          )}

          <button
            style={{
              marginTop: '1rem',
              width: '100%',
              padding: '0.75rem',
              background: 'transparent',
              border: `1px dashed ${styles.colors.border}`,
              borderRadius: '12px',
              color: styles.label.color,
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem'
            }}
            onClick={() => { setEditingTask(null); setTaskForm({ name: '', hours: 2 }); setShowTaskModal(true); }}
          >
            <Zap size={16} /> Add Personal Task
          </button>
        </div>

        {showTaskModal && (
          <div style={styles.modal}>
            <div style={{ ...styles.modalContent, textAlign: 'left' }}>
              <h3 style={{ marginBottom: '1.5rem' }}>{editingTask ? 'Edit Task' : 'Add Personal Task'}</h3>
              <div style={styles.formGroup}>
                <label style={styles.label}>Task Name</label>
                <input
                  style={styles.input}
                  value={taskForm.name}
                  onChange={e => setTaskForm({ ...taskForm, name: e.target.value })}
                  placeholder="Ex: Laboratory Maintenance"
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Estimated Hours</label>
                <input
                  type="number"
                  style={styles.input}
                  value={taskForm.hours}
                  onChange={e => setTaskForm({ ...taskForm, hours: parseInt(e.target.value) })}
                />
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <button style={styles.btnPrimary} onClick={handleSaveTask}>Save Task</button>
                <button style={styles.btnSecondary} onClick={() => setShowTaskModal(false)}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};




const ProfessorAnalytics = ({ theme, profScore }) => {
  const styles = getStyles(theme);
  const [activeLog, setActiveLog] = useState(null);
  const data = [
    { name: 'Programming & Data Structures', code: 'PDS', avg: 72, color: '#FF6B6B', students: 45, trend: 'up' },
    { name: 'Applied Linear Algebra', code: 'ALA', avg: 65, color: '#4ECDC4', students: 42, trend: 'down' },
    { name: 'Introduction to Optimization', code: 'OPT', avg: 81, color: '#45B7D1', students: 38, trend: 'up' },
    { name: 'Statistical Theory', code: 'STAT', avg: 68, color: '#96CEB4', students: 40, trend: 'stable' },
  ];

  const avgScore = Math.round(data.reduce((sum, d) => sum + d.avg, 0) / data.length);

  return (
    <div className="animate-slide-up" style={{ ...styles.section }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h3 style={{ ...styles.sectionTitle, marginBottom: '0.5rem' }}>
            <BarChart3 size={20} /> Course Analytics Overview
          </h3>
          <p style={{ margin: 0, color: styles.label.color, fontSize: '0.9rem' }}>Comprehensive performance metrics across {data.length} active courses.</p>
        </div>
        <div style={{ display: 'flex', gap: '1.5rem' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.75rem', color: styles.label.color, fontWeight: 700, textTransform: 'uppercase' }}>Avg Student Score</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#10b981' }}>{avgScore}%</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.75rem', color: styles.label.color, fontWeight: 700, textTransform: 'uppercase' }}>Dept. Percentile</div>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#6366f1' }}>94th</div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {data.map((course, idx) => (
          <div key={idx} className="hover-scale" style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', border: `1px solid ${styles.colors.border}`, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, right: 0, width: '4px', height: '100%', background: course.color }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div>
                <div style={{ fontSize: '0.7rem', fontWeight: 800, color: course.color, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{course.code}</div>
                <h4 style={{ margin: '0.25rem 0', fontSize: '1rem' }}>{course.name}</h4>
              </div>
              {course.trend === 'up' ? <TrendingUp size={18} color="#10b981" /> : <TrendingUp size={18} color="#ef4444" style={{ transform: 'rotate(90deg)' }} />}
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
                <span style={{ color: styles.label.color }}>Class Average</span>
                <span style={{ fontWeight: 700 }}>{course.avg}%</span>
              </div>
              <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '3px', position: 'relative' }}>
                <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${course.avg}%`, background: course.color, borderRadius: '3px', boxShadow: `0 0 10px ${course.color}44` }} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem', color: styles.label.color }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Users size={14} /> {course.students} Students</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><CheckCircle size={14} /> 92% Compliance</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: `1px solid ${styles.colors.border}` }}>
        <h3 style={{ ...styles.sectionTitle, color: '#10b981', marginBottom: '1.5rem' }}>
          <TrendingUp size={20} /> Teaching Methodology Impact Report
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
          {[
            { method: 'Active Recall', impact: '+24%', target: 'Retentivity', icon: <Zap size={20} color="#F59E0B" />, desc: 'Strategic replacements of passive tasks.' },
            { method: 'Visual Nodes', impact: '+38%', target: 'Clarity', icon: <Brain size={20} color="#6366f1" />, desc: 'Visualized BFS/DFS tracer utilization.' },
            { method: 'Adaptive Load', impact: '+15%', target: 'Engagement', icon: <Activity size={20} color="#10b981" />, desc: 'Burnout-aware deadline scheduling.' }
          ].map((item, id) => (
            <div key={id} style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: `1px solid ${styles.colors.border}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                {item.icon}
                <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#10b981' }}>{item.impact}</span>
              </div>
              <h5 style={{ margin: '0 0 0.25rem 0' }}>{item.method}</h5>
              <div style={{ fontSize: '0.65rem', color: styles.label.color, fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.5rem' }}>Target: {item.target}</div>
              <p style={{ margin: 0, fontSize: '0.75rem', color: styles.label.color, lineHeight: 1.4, marginBottom: '0.75rem' }}>{item.desc}</p>
              <button
                onClick={() => setActiveLog({ title: `${item.method} Impact Log`, content: `Detailed analysis of ${item.method} impact on student ${item.target.toLowerCase()} metrics over the last 30 days.` })}
                style={{ background: 'none', border: 'none', padding: 0, color: '#6366f1', fontSize: '0.7rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
              >
                VIEW DETAILED LOG <ChevronRight size={10} />
              </button>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(16,185,129,0.05)', borderRadius: '16px', border: '1px solid #10b98133', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <Award size={32} color="#10b981" />
          <div style={{ flex: 1 }}>
            <h4 style={{ margin: '0 0 0.25rem 0', color: '#10b981' }}>Methodology Efficiency Award</h4>
            <p style={{ margin: 0, fontSize: '0.85rem', color: styles.label.color }}>Your interleaved practice has improved average performance by 14%.</p>
          </div>
          <button
            onClick={() => setActiveLog({ title: "Global Impact Report", content: "Comprehensive cross-course analysis showing a 14% average gain in student performance due to AI-driven workload regulation." })}
            style={{ padding: '0.6rem 1rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 12px rgba(16,185,129,0.2)' }}
          >
            VIEW IMPACT LOGS
          </button>
        </div>
      </div>

      {/* NEW: Faculty Benchmarking Board */}
      <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: `1px solid ${styles.colors.border}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div>
            <h3 style={{ ...styles.sectionTitle, marginBottom: '0.25rem', color: '#6366f1' }}>
              <Users size={20} /> Faculty Benchmarking Board
            </h3>
            <p style={{ margin: 0, fontSize: '0.85rem', color: styles.label.color }}>How your course orchestration compares to the global faculty average.</p>
          </div>
          <div style={{ padding: '0.5rem 1rem', background: '#6366f115', borderRadius: '10px', color: '#6366f1', fontSize: '0.75rem', fontWeight: 700, border: '1px solid #6366f133' }}>
            RANK: #2 / 14 Faculty
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${styles.colors.border}` }}>
                <th style={{ padding: '1rem', color: styles.label.color, fontSize: '0.75rem', textTransform: 'uppercase' }}>Faculty / Course</th>
                <th style={{ padding: '1rem', color: styles.label.color, fontSize: '0.75rem', textTransform: 'uppercase' }}>IntelBud EPS</th>
                <th style={{ padding: '1rem', color: styles.label.color, fontSize: '0.75rem', textTransform: 'uppercase' }}>Success Rate</th>
                <th style={{ padding: '1rem', color: styles.label.color, fontSize: '0.75rem', textTransform: 'uppercase' }}>Optimization</th>
                <th style={{ padding: '1rem', color: styles.label.color, fontSize: '0.75rem', textTransform: 'uppercase' }}>Standing</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Prof. Elena', course: 'Computing', eps: 89, success: 95, opt: 98, standing: 'Elite', color: '#10b981' },
                { name: 'Dr. Aris (You)', course: 'PDS', eps: 85, success: 92, opt: 94, standing: 'High', color: '#6366f1' },
                { name: 'Prof. Sarah', course: 'Math', eps: 82, success: 88, opt: 91, standing: 'Good', color: '#f59e0b' },
                { name: 'Dr. James', course: 'Physics', eps: 78, success: 85, opt: 87, standing: 'Stable', color: styles.label.color },
              ].map((faculty, idx) => (
                <tr key={idx} style={{ borderBottom: `1px solid ${styles.colors.border}`, background: faculty.name.includes('(You)') ? 'rgba(99,102,241,0.05)' : 'transparent' }}>
                  <td style={{ padding: '1.25rem 1rem' }}>
                    <div style={{ fontWeight: 600 }}>{faculty.name}</div>
                    <div style={{ fontSize: '0.75rem', color: styles.label.color }}>{faculty.course}</div>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ fontWeight: 700, color: '#6366f1' }}>{faculty.eps}</div>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ fontSize: '0.85rem' }}>{faculty.success}%</div>
                    <div style={{ height: 4, width: 60, background: styles.app.background, borderRadius: 2, marginTop: 4 }}>
                      <div style={{ height: '100%', width: `${faculty.success}%`, background: '#10b981', borderRadius: 2 }} />
                    </div>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ fontSize: '0.85rem' }}>{faculty.opt}%</div>
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <span style={{ fontSize: '0.7rem', padding: '4px 8px', borderRadius: '40px', background: `${faculty.color}22`, color: faculty.color, fontWeight: 700, border: `1px solid ${faculty.color}44` }}>
                      {faculty.standing}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Individual Performance Reference Log */}
        <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: `1px solid ${styles.colors.border}` }}>
          <h3 style={{ ...styles.sectionTitle, marginBottom: '1.5rem', color: '#f59e0b' }}>
            <Clock size={20} /> Weekly Performance Reference Log
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
            {[
              { week: 'Week 1', score: 82, label: 'Engagement', trend: 'up' },
              { week: 'Week 2', score: 88, label: 'Clarity', trend: 'up' },
              { week: 'Week 3', score: 75, label: 'Workload', trend: 'down' },
              { week: 'Week 4', score: 92, label: 'Optimization', trend: 'up' }
            ].map((log, i) => (
              <div key={i} style={{ padding: '1.25rem', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: `1px solid ${styles.colors.border}`, position: 'relative' }}>
                <div style={{ fontSize: '0.7rem', color: styles.label.color, marginBottom: '0.5rem', fontWeight: 700 }}>{log.week}</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.25rem' }}>{log.score}%</div>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: log.trend === 'up' ? '#10b981' : '#ef4444', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  {log.trend === 'up' ? '📈' : '📉'} {log.label}
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem', background: 'rgba(245,158,11,0.05)', borderRadius: '12px', border: '1px solid rgba(245,158,11,0.2)' }}>
            <Lightbulb size={20} color="#f59e0b" />
            <p style={{ margin: 0, fontSize: '0.8rem', color: styles.label.color }}>
              <strong>Historical Insight:</strong> Optimal regulation scores align with early resource uploads during peak quiz weeks.
            </p>
          </div>
        </div>
      </div>

      {/* Predicted Performance Heatmap (EPS Reward) */}
      {profScore > 80 && (
        <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: `1px solid ${styles.colors.border}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h3 style={{ ...styles.sectionTitle, marginBottom: '0.25rem', color: '#8b5cf6' }}>
                <Activity size={20} /> AI Predicted Performance Heatmap
              </h3>
              <p style={{ margin: 0, fontSize: '0.85rem', color: styles.label.color }}>Unlocking advanced conceptual forecasting (EPS &gt; 80 Reward).</p>
            </div>
            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><div style={{ width: 12, height: 12, background: '#ef4444', borderRadius: '3px' }} /> &lt; 40%</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><div style={{ width: 12, height: 12, background: '#f59e0b', borderRadius: '3px' }} /> 40%-75%</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><div style={{ width: 12, height: 12, background: '#10b981', borderRadius: '3px' }} /> &gt; 75%</div>
            </div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.01)', borderRadius: '16px', padding: '1.5rem', border: `1px solid ${styles.colors.border}` }}>
            <div style={{ display: 'grid', gridTemplateColumns: '150px repeat(6, 1fr)', gap: '8px' }}>
              <div />
              {['Elite', 'Adv', 'Mid', 'Avg', 'Support', 'Critical'].map(b => (
                <div key={b} style={{ textAlign: 'center', fontSize: '0.7rem', color: styles.label.color, fontWeight: 700 }}>{b}</div>
              ))}

              {[
                { topic: 'Pointers', scores: [92, 85, 74, 62, 45, 32] },
                { topic: 'Memory', scores: [88, 81, 68, 55, 38, 25] },
                { topic: 'Linked Lists', scores: [95, 89, 82, 70, 52, 41] },
                { topic: 'Binary Trees', scores: [90, 84, 76, 61, 48, 35] },
                { topic: 'Sorting', scores: [98, 92, 88, 78, 65, 54] }
              ].map(row => (
                <React.Fragment key={row.topic}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600 }}>{row.topic}</div>
                  {row.scores.map((s, i) => (
                    <div
                      key={i}
                      className="hover-scale"
                      title={`${s}% Probable Success`}
                      style={{
                        height: '32px',
                        background: s > 75 ? '#10b981' : s > 40 ? '#f59e0b' : '#ef4444',
                        borderRadius: '6px',
                        opacity: 0.6 + (s / 100) * 0.4,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        color: 'white',
                        cursor: 'help'
                      }}
                    >
                      {s}%
                    </div>
                  ))}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div style={{ marginTop: '1.5rem', padding: '1.25rem', background: 'rgba(139,92,246,0.05)', borderRadius: '16px', border: '1px solid rgba(139,92,246,0.2)', display: 'flex', gap: '1rem' }}>
            <Zap size={24} color="#8b5cf6" />
            <div>
              <strong style={{ fontSize: '0.9rem', color: '#8b5cf6', display: 'block', marginBottom: '0.25rem' }}>IntelBud Forecast Insight</strong>
              <p style={{ margin: 0, fontSize: '0.85rem', color: styles.label.color }}>Students in the 'Support' bucket are expected to struggle significantly with Memory Management. Suggest adding a visual tracer resource before Monday.</p>
            </div>
          </div>
        </div>
      )}

      {activeLog && (
        <div style={styles.modal} onClick={() => setActiveLog(null)}>
          <div className="animate-pop-in" style={{ ...styles.modalContent, textAlign: 'left', maxWidth: '400px' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: `1px solid ${styles.colors.border}` }}>
              <FileText size={20} color="#6366f1" />
              <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{activeLog.title}</h3>
            </div>
            <p style={{ color: styles.label.color, fontSize: '0.9rem', lineHeight: 1.6, margin: '0 0 1.5rem 0' }}>
              {activeLog.content}
            </p>
            <div style={{ background: 'rgba(99,102,241,0.05)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(99,102,241,0.1)', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#6366f1', textTransform: 'uppercase', marginBottom: '0.25rem' }}>AI Summary</div>
              <div style={{ fontSize: '0.8rem', color: 'white' }}>Positive correlation detected between methodology adoption and student conceptual retentivity.</div>
            </div>
            <button style={styles.btnPrimary} onClick={() => setActiveLog(null)}>Close Log</button>
          </div>
        </div>
      )}
    </div>
  );
};


const ProfessorDashboard = ({ user, onLogout, theme, workloads, addTask, updateTask, deleteTask }) => {
  const [activeTab, setActiveTab] = useState('overview');
  // Initialize with user's course if available, else default
  const [selectedCourse, setSelectedCourse] = useState(user.course ? COURSES.find(c => c.id === user.course) : COURSES[0]);
  // Workloads come from props (tasks)
  const [showUpload, setShowUpload] = useState(false);
  const [uploadType, setUploadType] = useState(null);
  const [form, setForm] = useState({ title: '', dueDate: '', hours: 2, weight: 10, attachments: [] });
  const [notification, setNotification] = useState(null);
  const [showSubjectModal, setShowSubjectModal] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [profScore, setProfScore] = useState(85);
  const [highlightType, setHighlightType] = useState(null);
  const [priorityMode, setPriorityMode] = useState('fcfs'); // 'fcfs' or 'priority'
  const [showQuizAlert, setShowQuizAlert] = useState(false);
  const [projectConflictData, setProjectConflictData] = useState(null);
  const styles = getStyles(theme);
  const isDark = theme === 'dark';

  const showToast = (msg, type = 'success', action = null, onAction = null) => {
    setNotification({ msg, type, action, onAction });
    setTimeout(() => setNotification(null), 5000);
  };

  useEffect(() => {
    if (workloads.length === 0) {
      setTimeout(() => showToast("Reminder: No work uploaded! Please assign tasks.", "error"), 1000);
    } else {
      setTimeout(() => showToast(
        "Welcome back! Quiz Week is approaching.",
        "info",
        "Prepare Now",
        () => {
          setActiveTab('upload');
          setHighlightType('resource');
        }
      ), 1500);

      // Trigger Quiz Alert Modal for Professors
      const hasSeenAlert = sessionStorage.getItem('profQuizAlertShown');
      if (!hasSeenAlert) {
        setTimeout(() => setShowQuizAlert(true), 3000);
        sessionStorage.setItem('profQuizAlertShown', 'true');
      }
    }
  }, []);

  const conflicts = useMemo(() => detectConflicts(workloads), [workloads]);
  const studentsNeedingSupport = useMemo(() => {
    const bst = new BST();
    [
      { id: 1, name: 'Student Alpha', iqScore: 45, weakness: 'Memory Allocation', course: 'pds', approach: 'Assign visual pointers debugging exercises and use stack-heap diagrams.' },
      { id: 2, name: 'Student Beta', iqScore: 42, weakness: 'Vector Spaces', course: 'ala', approach: 'Provide geometric interpretations of linear transformations and basis changes.' },
      { id: 3, name: 'Student Gamma', iqScore: 38, weakness: 'Gradient Descent', course: 'opt', approach: 'Use interactive visualizations of cost surfaces and step-size impact.' },
      { id: 4, name: 'Student Delta', iqScore: 48, weakness: 'Bayesian Logic', course: 'stat', approach: 'Use tree diagrams to visualize conditional probability pathways.' },
      { id: 5, name: 'Student Epsilon', iqScore: 35, weakness: 'Graph Cycles', course: 'pds', approach: 'Practice Topological Sort manual traces with small edge cases.' }
    ].forEach(s => bst.insert(s.iqScore, s));

    // Filter by professor's course if they are managing one specifically
    const list = bst.inOrder().filter(s => s.value < 50);
    return user.course ? list.filter(s => s.data.course === user.course) : list;
  }, [user.course]);



  const handleUpload = (type) => {
    setUploadType(type);
    setForm({ title: '', dueDate: new Date().toISOString().split('T')[0], hours: 2, weight: 10, attachments: [] }); // Reset form
    // Inline flow - no modal trigger needed
  };

  const confirmUpload = () => {
    if (!form.title) return showToast("Please enter a title", "error");

    // Helper to get week start date (Sunday)
    const getWeekStart = (dateStr) => {
      const d = new Date(dateStr);
      const day = d.getDay();
      const diff = d.getDate() - day;
      const start = new Date(d.setDate(diff));
      return start.toISOString().split('T')[0];
    };

    const targetWeek = getWeekStart(form.dueDate);
    let errorMsg = null;
    let epsChange = 0;
    const weeklyWorkloads = workloads.filter(w => getWeekStart(w.dueDate) === targetWeek);

    // Resources are "Student Help" - skip all blockers & give bonus
    if (uploadType === 'resource') {
      epsChange = 5;
    } else {
      const courseWeekly = weeklyWorkloads.filter(w => w.course === selectedCourse.id);
      const totalTests = weeklyWorkloads.filter(w => w.type === 'test').length;
      const totalAssignments = weeklyWorkloads.filter(w => w.type === 'assignment').length;

      // 1. Test Conflict Check
      if (uploadType === 'test') {
        if (totalTests >= 1) {
          if (priorityMode === 'priority') {
            const existingTestWorkload = weeklyWorkloads.find(w => w.type === 'test');
            const existingCourse = COURSES.find(c => c.id === existingTestWorkload.course);
            if (selectedCourse.credits <= (existingCourse?.credits || 0)) {
              errorMsg = `Priority Block: Weekly Test slot taken by ${existingCourse?.name} (${existingCourse?.credits}pts). Your course (${selectedCourse.credits}pts) cannot displace it.`;
            } else {
              epsChange = -10;
              showToast(`Priority Override: Displaced ${existingCourse?.name}'s Test. (-10 EPS)`, "warning");
            }
          } else {
            errorMsg = "STRICT CONFLICT: Another course has already scheduled a test. Only 1 Test allowed globally/week (FCFS Policy).";
          }
        } else if (courseWeekly.filter(w => w.type === 'test').length >= 1) {
          errorMsg = `Conflict: ${selectedCourse.name} already has a test scheduled for this week.`;
        }
      }
      // 2. Assignment Conflict Check
      else if (uploadType === 'assignment') {
        if (courseWeekly.filter(w => w.type === 'assignment').length >= 1) {
          errorMsg = `STRICT CONFLICT: ${selectedCourse.name} already has an assignment this week. Max 1 per course.`;
        } else if (totalAssignments >= 3) {
          if (priorityMode === 'priority') {
            const minAssignmentCredit = Math.min(...weeklyWorkloads.filter(w => w.type === 'assignment').map(w => COURSES.find(c => c.id === w.course)?.credits || 0));
            if (selectedCourse.credits <= minAssignmentCredit) {
              errorMsg = `Priority Block: All slots taken by ≥${minAssignmentCredit}pt courses.`;
            } else {
              epsChange = -5;
              showToast(`Priority Override: Displaced a lower-credit assignment slot. (-5 EPS)`, "info");
            }
          } else {
            errorMsg = "Student Overload: Weekly Global Limit of 3 Assignments reached (FCFS Policy).";
          }
        }
      }
      // 3. Project Proximity Check
      else if (uploadType === 'project') {
        const quizStart = new Date('2026-02-23');
        const projectDue = new Date(form.dueDate);
        const daysDiff = (quizStart - projectDue) / (1000 * 60 * 60 * 24);
        if (daysDiff >= -2 && daysDiff <= 14) {
          setProjectConflictData({
            originalCredits: 20,
            suggested: { quiz: 10, assignment: 5, test: 5 },
            reason: "STUDENT WORK OVERLOAD: Proximity to Quiz Week (Feb 23-25)"
          });
          return;
        }
      }
    }

    // 4. Red Zone Fatigue Check (New Logic)
    if (form.hours) {
      const currentWeeklyHours = weeklyWorkloads.reduce((sum, w) => sum + (w.hours || 0), 0);
      const newTotalHours = currentWeeklyHours + (form.hours || 0);

      if (newTotalHours > 30) {
        epsChange -= 5;
        showToast("RED ZONE ALERT: Student weekly workload >30hrs. Limit exceeded. Please optimize schedule.", "warning");
        // We do NOT block, but we penalize
      }
    }

    if (errorMsg) {
      setProfScore(prev => Math.max(0, prev - 10));
      return showToast(errorMsg, "error", "Check Matrix", () => setActiveTab('overview'));
    }

    // Apply EPS changes
    setProfScore(prev => Math.min(100, Math.max(0, prev + epsChange)));

    // Add new workload to list
    const newWorkload = {
      id: Date.now(),
      course: selectedCourse.id,
      type: uploadType,
      title: form.title,
      name: form.title,
      dueDate: form.dueDate,
      hours: form.hours,
      weight: form.weight,
      estimatedHours: form.hours,
      attachments: form.attachments,
      status: 'pending',
      daysUntilDue: Math.ceil((new Date(form.dueDate) - new Date()) / (1000 * 60 * 60 * 24))
    };

    addTask(newWorkload);
    showToast(`SUCCESS: ${uploadType.charAt(0).toUpperCase() + uploadType.slice(1)} "${form.title}" uploaded! ${epsChange !== 0 ? `(${epsChange > 0 ? '+' : ''}${epsChange} EPS)` : ''}`);
    setUploadType(null); // Return to grid view
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'upload':
        return (
          <div className="animate-slide-up" style={styles.section}>
            {!uploadType ? (
              <>
                <div style={{ marginBottom: '2.5rem' }}>
                  <h3 style={{ ...styles.sectionTitle, fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                    <Upload size={24} /> New Academic Delivery
                  </h3>
                  <p style={{ margin: 0, color: styles.label.color, fontSize: '0.95rem' }}>
                    Select a workload type to assign to <strong style={{ color: '#6366f1' }}>{selectedCourse.name}</strong>.
                    IntelBud will automatically check for student fatigue and scheduling overlaps.
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                  {[
                    { type: 'assignment', icon: <FileText size={32} />, label: 'Assignment', color: '#6366f1', desc: 'Standard weekly tasks', limit: 'Max 1/Course/Wk' },
                    { type: 'test', icon: <Target size={32} />, label: 'Test/Quiz', color: '#10b981', desc: 'Summative assessments', limit: 'Max 1 GLOBAL/Wk' },
                    { type: 'project', icon: <Zap size={32} />, label: 'Project', color: '#f59e0b', desc: 'Long-term delivery', limit: 'IntelBud Audited' },
                    { type: 'resource', icon: <BookOpen size={32} />, label: 'Resources', color: '#8b5cf6', desc: 'Extra study material', limit: 'No Limit' }
                  ].map((item) => {
                    const isSelected = uploadType === item.type;
                    const isHighlighted = highlightType === item.type;

                    return (
                      <div
                        key={item.type}
                        className={`hover-scale ${isHighlighted ? 'animate-highlight' : ''}`}
                        style={{
                          ...styles.uploadCard,
                          background: isSelected
                            ? `linear-gradient(145deg, ${item.color}22, ${styles.colors.card})`
                            : isDark
                              ? 'linear-gradient(145deg, #1e1e2d, #1a1a24)'
                              : 'white',
                          border: isSelected || isHighlighted
                            ? `2px solid ${item.color}`
                            : `1px solid ${styles.colors.border}`,
                          boxShadow: isSelected || isHighlighted
                            ? `0 12px 36px ${item.color}33`
                            : '0 4px 20px rgba(0,0,0,0.05)',
                          transform: isSelected ? 'translateY(-4px)' : 'none',
                          opacity: 1 // Ensure visibility
                        }}
                        onClick={() => {
                          handleUpload(item.type);
                          setHighlightType(null);
                        }}
                      >
                        <div style={{
                          width: 64, height: 64, borderRadius: '20px',
                          background: `linear-gradient(135deg, ${item.color}22, ${item.color}11)`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center', color: item.color,
                          marginBottom: '1rem',
                          boxShadow: `0 8px 16px ${item.color}22`
                        }}>
                          {item.icon}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', width: '100%', marginBottom: '0.25rem' }}>
                          <span style={{ fontWeight: 700, fontSize: '1.2rem', color: isDark ? 'white' : '#1f2937' }}>{item.label}</span>
                          {item.type === 'project' && <Brain size={18} color="#f59e0b" />}
                        </div>
                        <p style={{ margin: '0 0 1.25rem 0', fontSize: '0.85rem', color: styles.label.color, textAlign: 'left', lineHeight: 1.5 }}>{item.desc}</p>
                        <div style={{
                          padding: '6px 12px', borderRadius: '8px',
                          background: isDark ? 'rgba(0,0,0,0.2)' : '#f3f4f6',
                          fontSize: '0.7rem', fontWeight: 800, color: item.color,
                          textTransform: 'uppercase', letterSpacing: '0.05em',
                          width: 'fit-content'
                        }}>
                          {item.limit}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div style={{ marginTop: '2.5rem', padding: '1.5rem', background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.05))', borderRadius: '16px', border: '1px solid rgba(99,102,241,0.2)', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                  <div style={{ padding: '10px', background: '#6366f122', borderRadius: '12px' }}>
                    <Lightbulb size={24} color="#6366f1" />
                  </div>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: styles.label.color, lineHeight: 1.6 }}>
                    <strong>Pro-Tip:</strong> Uploading <strong>Resources</strong> during high-stress weeks (like Quiz Weeks) provides an <span style={{ color: '#10b981', fontWeight: 700 }}>EPS Bonus</span> and helps students without increasing their workload fatigue.
                  </p>
                </div>
              </>
            ) : (
              <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <button
                  onClick={() => setUploadType(null)}
                  style={{
                    background: 'transparent', border: 'none', color: styles.label.color,
                    display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer',
                    marginBottom: '1.5rem', fontSize: '0.9rem', fontWeight: 600
                  }}
                  className="hover-scale"
                >
                  <ChevronRight size={18} style={{ transform: 'rotate(180deg)' }} /> Back to Selection
                </button>

                <div style={{ padding: '2rem', background: isDark ? '#1e1e2d' : 'white', borderRadius: '20px', border: `1px solid ${styles.colors.border}`, boxShadow: '0 10px 40px -10px rgba(0,0,0,0.2)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', paddingBottom: '1rem', borderBottom: `1px solid ${styles.colors.border}` }}>
                    <h2 style={{ margin: 0, textTransform: 'capitalize', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <Upload size={28} color="#6366f1" /> Upload {uploadType}
                    </h2>
                    <div style={{ padding: '6px 12px', background: '#6366f115', color: '#6366f1', borderRadius: '8px', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase' }}>
                      {selectedCourse.name}
                    </div>
                  </div>

                  {projectConflictData && (
                    <div className="animate-pop-in" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid #ef444455', padding: '1.25rem', borderRadius: '12px', marginBottom: '2rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ef4444', fontWeight: 700, marginBottom: '0.5rem' }}>
                        <AlertTriangle size={20} /> UPLOAD BLOCKED
                      </div>
                      <p style={{ margin: 0, fontSize: '0.9rem', color: styles.label.color, lineHeight: 1.5 }}>{projectConflictData.reason}. IntelBud has suggested an alternative path below.</p>

                      <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                          {[
                            { label: 'Quiz', val: projectConflictData.suggested.quiz, col: '#6366f1' },
                            { label: 'Assign', val: projectConflictData.suggested.assignment, col: '#10b981' },
                            { label: 'Test', val: projectConflictData.suggested.test, col: '#8b5cf6' }
                          ].map(s => (
                            <div key={s.label} style={{ flex: 1, padding: '0.75rem', background: `${s.col}11`, borderRadius: '8px', border: `1px solid ${s.col}33` }}>
                              <div style={{ fontSize: '0.75rem', color: styles.label.color }}>{s.label}</div>
                              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: s.col }}>+{s.val}%</div>
                            </div>
                          ))}
                        </div>
                        <button
                          onClick={() => {
                            showToast("IntelBud Path Activated! Marks redistributed successfully.", "success");
                            setProfScore(prev => Math.min(100, prev + 10));
                            setUploadType(null);
                            setProjectConflictData(null);
                          }}
                          style={{ ...styles.btnPrimary, width: '100%', justifyContent: 'center' }}
                        >
                          <CheckCircle size={18} /> Confirm Redistribution Path
                        </button>
                      </div>
                    </div>
                  )}

                  <div style={{ display: 'grid', gap: '1.5rem', opacity: projectConflictData ? 0.5 : 1, pointerEvents: projectConflictData ? 'none' : 'auto' }}>
                    <div style={styles.formGroup}>
                      <label style={styles.label}>Title / Topic Name</label>
                      <input
                        style={{ ...styles.input, padding: '1rem', fontSize: '1rem' }}
                        value={form.title}
                        onChange={e => setForm({ ...form, title: e.target.value })}
                        placeholder="E.g., Week 5 Problem Set: Graph Theory"
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                      <div style={styles.formGroup}>
                        <label style={styles.label}>Grade Weight / Points</label>
                        <input
                          style={{ ...styles.input, padding: '1rem' }}
                          type="number"
                          min="0"
                          max="100"
                          value={form.weight}
                          onChange={e => setForm({ ...form, weight: parseInt(e.target.value) || 0 })}
                        />
                      </div>
                      <div style={styles.formGroup}>
                        <label style={styles.label}>Due Date</label>
                        <input
                          style={{ ...styles.input, padding: '1rem' }}
                          type="date"
                          value={form.dueDate}
                          onChange={e => setForm({ ...form, dueDate: e.target.value })}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                      <div style={styles.formGroup}>
                        <label style={styles.label}>Est. Hours to Complete</label>
                        <input
                          style={{ ...styles.input, padding: '1rem' }}
                          type="number"
                          min="0.5"
                          step="0.5"
                          value={form.hours}
                          onChange={e => setForm({ ...form, hours: parseFloat(e.target.value) || 0 })}
                        />
                      </div>
                      <div style={styles.formGroup}>
                        <label style={styles.label}>Allowed File Types</label>
                        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                          {['PDF', 'DOCX', 'ZIP', 'MP4'].map(t => (
                            <div key={t} style={{ padding: '4px 8px', borderRadius: '4px', background: '#ffffff11', fontSize: '0.7rem', color: styles.label.color, border: `1px solid ${styles.colors.border}` }}>{t}</div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div style={styles.formGroup}>
                      <label style={styles.label}>Attachments & Resources</label>
                      <div style={{
                        border: `2px dashed ${styles.colors.border}`, borderRadius: '12px', padding: '2rem',
                        textAlign: 'center', cursor: 'pointer', background: 'rgba(255,255,255,0.01)', transition: 'all 0.2s'
                      }}
                        className="hover-glow"
                      >
                        <input
                          type="file"
                          multiple
                          onChange={(e) => {
                            const files = Array.from(e.target.files);
                            setForm({ ...form, attachments: files.map(f => f.name) });
                          }}
                          style={{ display: 'none' }}
                          id="file-upload"
                        />
                        <label htmlFor="file-upload" style={{ cursor: 'pointer', width: '100%', display: 'block' }}>
                          <Upload size={32} color="#6366f1" style={{ marginBottom: '0.5rem' }} />
                          <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Click to Upload Files</div>
                          <div style={{ fontSize: '0.8rem', color: styles.label.color }}>PDF, Video, Links, Images</div>
                          {form.attachments.length > 0 && (
                            <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                              {form.attachments.map((f, i) => (
                                <div key={i} style={{ fontSize: '0.85rem', color: '#10b981' }}>✓ {f}</div>
                              ))}
                            </div>
                          )}
                        </label>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                      <button
                        onClick={() => setUploadType(null)}
                        style={{ ...styles.btnSecondary, flex: 1, padding: '1rem', justifyContent: 'center' }}
                      >
                        Cancel
                      </button>
                      <button
                        onClick={confirmUpload}
                        style={{ ...styles.btnPrimary, flex: 2, padding: '1rem', justifyContent: 'center', fontSize: '1rem' }}
                      >
                        <CheckCircle size={20} /> Confirm {uploadType ? uploadType.charAt(0).toUpperCase() + uploadType.slice(1) : 'Upload'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      case 'students':
        return (
          <div className="animate-slide-up" style={styles.section}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div>
                <h3 style={{ ...styles.sectionTitle, marginBottom: '0.25rem' }}><AlertCircle size={20} /> Students Needing Support</h3>
                <p style={{ color: styles.label.color, fontSize: '0.85rem' }}>Identified via IQ metrics and conceptual adherence scoring.</p>
              </div>
              <div style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444', padding: '0.5rem 1rem', borderRadius: '10px', fontSize: '0.85rem', fontWeight: 600 }}>
                {studentsNeedingSupport.length} Students Flagged
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {studentsNeedingSupport.map(({ value, data }) => (
                <div
                  key={data.id}
                  className="hover-scale"
                  style={{
                    padding: '1.5rem',
                    background: styles.section.background,
                    borderRadius: '20px',
                    border: `1px solid ${styles.colors.border}`,
                    borderLeft: `4px solid #ef4444`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.25rem'
                  }}
                >
                  <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                    <div style={{ ...styles.avatar, width: 50, height: 50, fontSize: '1.2rem' }}>{data.name.charAt(8)}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
                        <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>{data.name}</span>
                        <span style={{ fontSize: '0.75rem', padding: '2px 8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', color: styles.label.color }}>ID: 2026-00{data.id}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ fontSize: '0.85rem', color: styles.label.color }}>
                          IQ Score: <strong style={{ color: 'white' }}>{value}</strong>
                        </span>
                        <span style={{ width: 1, height: 12, background: styles.colors.border }} />
                        <span style={{ fontSize: '0.85rem', color: '#ef4444', fontWeight: 600 }}>Urgent Attention Required</span>
                      </div>
                    </div>
                    <button
                      onClick={() => showToast(`Inquiry sent regarding ${data.weakness}`, 'info')}
                      style={{
                        padding: '0.75rem 1.25rem',
                        background: '#6366f1',
                        color: 'white',
                        border: 'none',
                        borderRadius: '12px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                      }}
                    >
                      <MessageSquare size={18} /> Reach Out
                    </button>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '1.5rem', padding: '1.25rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px' }}>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ef4444', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: 600 }}>
                        <Zap size={16} /> CONCEPTUAL WEAKNESS
                      </div>
                      <div style={{ fontSize: '1rem', fontWeight: 600, color: 'white' }}>{data.weakness}</div>
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10b981', marginBottom: '0.5rem', fontSize: '0.85rem', fontWeight: 600 }}>
                        <Activity size={16} /> RECOMMENDED APPROACH
                      </div>
                      <div style={{ fontSize: '0.9rem', color: styles.label.color, lineHeight: 1.5 }}>{data.approach}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'calendar':
        return (
          <>
            <ProfessorCalendar
              workloads={workloads}
              theme={theme}
              addTask={addTask}
              updateTask={updateTask}
              deleteTask={deleteTask}
              showToast={showToast}
            />
            {showQuizAlert && (
              <QuizAlertModal
                onClose={() => setShowQuizAlert(false)}
                onPrepare={() => {
                  setActiveTab('upload');
                  setHighlightType('resource');
                }}
                theme={theme}
              />
            )}
          </>
        );
      case 'analytics':
        return <ProfessorAnalytics theme={theme} profScore={profScore} />;
      default: // Overview
        return (
          <>
            {/* Logic Toggle Banner */}
            <div className="animate-slide-up" style={{
              padding: '1rem 1.5rem',
              background: 'rgba(255,255,255,0.02)',
              border: `1px solid ${styles.colors.border}`,
              borderRadius: '12px',
              marginBottom: '1.5rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '8px', borderRadius: '8px', background: '#6366f122', color: '#6366f1' }}>
                  <TrendingUp size={20} />
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: '0.95rem' }}>Scheduling Logic: <span style={{ color: '#6366f1' }}>{priorityMode === 'fcfs' ? 'First Come First Serve' : 'Credit-Based Priority'}</span></h4>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: styles.label.color }}>Define how limited weekly slots (3 assignments, 1 test) are allocated.</p>
                </div>
              </div>
              <div style={{ display: 'flex', background: styles.app.background, borderRadius: '8px', padding: '4px', border: `1px solid ${styles.colors.border}` }}>
                <button
                  onClick={() => setPriorityMode('fcfs')}
                  style={{
                    padding: '6px 12px', border: 'none', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 600,
                    background: priorityMode === 'fcfs' ? '#6366f1' : 'transparent',
                    color: priorityMode === 'fcfs' ? 'white' : styles.label.color,
                    cursor: 'pointer', transition: 'all 0.2s'
                  }}
                >
                  FCFS
                </button>
                <button
                  onClick={() => setPriorityMode('priority')}
                  style={{
                    padding: '6px 12px', border: 'none', borderRadius: '6px', fontSize: '0.8rem', fontWeight: 600,
                    background: priorityMode === 'priority' ? '#6366f1' : 'transparent',
                    color: priorityMode === 'priority' ? 'white' : styles.label.color,
                    cursor: 'pointer', transition: 'all 0.2s'
                  }}
                >
                  Credit Priority
                </button>
              </div>
            </div>

            {/* Quiz Week Alert Banner */}
            <div className="animate-slide-up" style={{
              padding: '1.5rem',
              background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.05))',
              border: '1px solid rgba(99,102,241,0.3)',
              borderRadius: '16px',
              marginBottom: '2rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1.5rem'
            }}>
              <div style={{ width: 60, height: 60, borderRadius: '50%', background: '#6366f122', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Target size={30} color="#6366f1" className="animate-pulse" />
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.1rem' }}>Quiz Week is Approaching! 🎯</h3>
                <p style={{ margin: 0, color: styles.label.color, fontSize: '0.9rem' }}>
                  IntelBud has scheduled **Quiz 2** for Feb 23-25. Please ensure all preparation materials and practice tests are uploaded by Feb 15.
                </p>
              </div>
              <button
                onClick={() => {
                  setActiveTab('upload');
                  setHighlightType('resource');
                }}
                style={{
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  border: 'none',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '12px',
                  color: 'white',
                  fontWeight: 600,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  boxShadow: '0 4px 12px rgba(99,102,241,0.3)'
                }}
              >
                Prepare for Exam
              </button>
            </div>

            <div className="animate-slide-up" style={styles.section}>
              <h3 style={styles.sectionTitle}><Clock size={20} /> Student Hours Remaining</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem' }}>
                {COURSES.map((c, i) => {
                  const courseW = workloads.filter(w => w.course === c.id);
                  const used = courseW.reduce((s, w) => s + (w.hours || 2), 0);
                  const rem = c.studyHours - used;
                  const status = getTrafficStatus(used, c.studyHours);
                  const isProfsCourse = c.id === user.course;

                  return (
                    <div
                      key={c.id}
                      className="hover-scale"
                      onClick={() => {
                        setSelectedSubject(c);
                        setShowSubjectModal(true);
                      }}
                      style={{
                        ...styles.hoursCard,
                        background: isProfsCourse ? 'rgba(99,102,241,0.05)' : styles.section.background,
                        borderColor: isProfsCourse ? '#6366f1' : status.color,
                        animationDelay: `${i * 100}ms`,
                        cursor: 'pointer',
                        position: 'relative'
                      }}
                    >
                      {isProfsCourse && (
                        <div style={{ position: 'absolute', top: -10, right: 10, background: '#6366f1', color: 'white', padding: '2px 8px', borderRadius: '4px', fontSize: '0.65rem', fontWeight: 800 }}>
                          YOUR COURSE
                        </div>
                      )}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.75rem', fontSize: '0.9rem' }}>
                        <span style={{ ...styles.courseDot, background: c.color }} /><span>{c.name.split(' ')[0]}</span>
                      </div>
                      <div style={{ position: 'relative', width: 80, height: 80, margin: '0 auto 0.75rem' }}>
                        <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
                          <circle cx="50" cy="50" r="40" fill="none" stroke={styles.app.background} strokeWidth="8" />
                          <circle cx="50" cy="50" r="40" fill="none" stroke={status.color} strokeWidth="8" strokeDasharray={`${(used / c.studyHours) * 251.2} 251.2`} transform="rotate(-90 50 50)" />
                        </svg>
                        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                          <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>{rem}h</span>
                          <span style={{ fontSize: '0.75rem', color: styles.label.color }}>left</span>
                        </div>
                      </div>
                      <div style={{ fontSize: '0.8rem', fontWeight: 600, color: status.color }}>{status.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* NEW: Student Success Optimization Path */}
            <div className="animate-slide-up delay-100" style={{ ...styles.section, background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.05), rgba(99, 102, 241, 0.05))', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div>
                  <h3 style={{ ...styles.sectionTitle, marginBottom: '0.25rem', color: '#10b981' }}><Zap size={20} /> Academic Performance Optimization Path</h3>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: styles.label.color }}>Strategic milestones to maximize student grade outcomes.</p>
                </div>
                <div style={styles.improvementBadge}><Award size={18} /> Goal: +15% Avg Grade</div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', position: 'relative', padding: '1rem 0' }}>
                {/* Connector Line */}
                <div style={{ position: 'absolute', top: '2.5rem', left: '2rem', right: '2rem', height: '2px', background: 'rgba(255,255,255,0.1)', zIndex: 0 }} />

                {[
                  { title: 'Gap Analysis', desc: 'Identify conceptual outliers.', icon: <Search size={20} />, active: true, step: 1 },
                  { title: 'Resource Sync', desc: 'Upload targeted materials.', icon: <BookOpen size={20} />, active: studentsNeedingSupport.length > 0, step: 2 },
                  { title: 'Pulse Check', desc: 'Monitor study session health.', icon: <Activity size={20} />, active: false, step: 3 },
                  { title: 'Grade Boost', desc: 'Final grade calibration.', icon: <TrendingUp size={20} />, active: false, step: 4 }
                ].map((m, i) => (
                  <div key={i} style={{ flex: 1, textAlign: 'center', zIndex: 1, position: 'relative' }}>
                    <div style={{
                      width: 50, height: 50, borderRadius: '50%', margin: '0 auto 1rem',
                      background: m.active ? '#10b981' : styles.app.background,
                      border: `3px solid ${m.active ? '#10b981' : 'rgba(255,255,255,0.1)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: m.active ? 'white' : styles.label.color,
                      boxShadow: m.active ? '0 0 15px rgba(16,185,129,0.3)' : 'none'
                    }}>
                      {m.icon}
                    </div>
                    <h5 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: m.active ? 'white' : styles.label.color }}>{m.title}</h5>
                    <p style={{ margin: 0, fontSize: '0.7rem', color: styles.label.color, padding: '0 0.5rem', lineHeight: 1.4 }}>{m.desc}</p>
                    {m.active && i === 1 && (
                      <button
                        onClick={() => setActiveTab('upload')}
                        style={{ marginTop: '0.75rem', padding: '4px 10px', fontSize: '0.7rem', borderRadius: '4px', background: '#10b98122', border: '1px solid #10b98155', color: '#10b981', cursor: 'pointer' }}
                      >
                        Action Required
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-slide-up delay-200" style={styles.section}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ ...styles.sectionTitle, marginBottom: 0 }}><BarChart3 size={20} /> Recorded Professor Performance</h3>
                <span style={{ fontSize: '0.85rem', color: profScore < 70 ? '#ef4444' : '#10b981', fontWeight: 600 }}>
                  {profScore < 70 ? '⚠️ Optimization Required' : '✅ Peak Efficiency'}
                </span>
              </div>

              <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
                <div style={{ flex: 1, padding: '1.5rem', background: 'rgba(239,68,68,0.05)', borderRadius: '20px', border: '1px solid rgba(239,68,68,0.1)' }}>
                  <h4 style={{ fontSize: '0.9rem', color: '#ef4444', marginBottom: '1rem', fontWeight: 700 }}>PRE-INTELBUD ERA</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                        <span>Avg. Student Overload</span>
                        <strong style={{ color: '#ef4444' }}>45%</strong>
                      </div>
                      <div style={{ height: 6, background: 'rgba(239,68,68,0.1)', borderRadius: '3px' }}><div style={{ width: '45%', height: '100%', background: '#ef4444', borderRadius: '3px' }} /></div>
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                        <span>Regulation Measure (Manual)</span>
                        <strong style={{ color: '#ef4444' }}>12%</strong>
                      </div>
                      <div style={{ height: 6, background: 'rgba(239,68,68,0.1)', borderRadius: '3px' }}><div style={{ width: '12%', height: '100%', background: '#ef4444', borderRadius: '3px' }} /></div>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', color: styles.label.color }}><TrendingUp size={32} style={{ opacity: 0.3 }} /></div>

                <div style={{ flex: 1, padding: '1.5rem', background: 'rgba(16,185,129,0.05)', borderRadius: '20px', border: '1px solid rgba(16,185,129,0.1)' }}>
                  <h4 style={{ fontSize: '0.9rem', color: '#10b981', marginBottom: '1rem', fontWeight: 700 }}>INTELBUD ACTIVE PERIOD</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                        <span>Current Student Overload</span>
                        <strong style={{ color: '#10b981' }}>{Math.round(100 - profScore / 1.2)}%</strong>
                      </div>
                      <div style={{ height: 6, background: 'rgba(16,185,129,0.1)', borderRadius: '3px' }}><div style={{ width: `${100 - profScore / 1.2}%`, height: '100%', background: '#10b981', borderRadius: '3px' }} /></div>
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.85rem' }}>
                        <span>Regulation Measure (AI-Automated)</span>
                        <strong style={{ color: '#10b981' }}>98%</strong>
                      </div>
                      <div style={{ height: 6, background: 'rgba(16,185,129,0.1)', borderRadius: '3px' }}><div style={{ width: '98%', height: '100%', background: '#10b981', borderRadius: '3px' }} /></div>
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ ...styles.improvementBadge, background: '#10b98115', color: '#10b981', width: '100%', justifyContent: 'center', padding: '1rem' }}>
                <Award size={20} /> IntelBud Insight: Your regulation effectiveness has improved by 86% since system adoption.
              </div>
            </div>

            <div className="animate-slide-up delay-300" style={styles.section}>
              <h3 style={{ ...styles.sectionTitle, color: '#6366f1' }}><Flame size={20} /> IntelBud Score Booster Guidelines</h3>
              <p style={{ margin: '0 0 1.5rem 0', fontSize: '0.85rem', color: styles.label.color }}>Actionable strategies to improve your Effective Professor Score (EPS) and classroom impact.</p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                {[
                  { title: 'Student Help Shift', desc: 'Prioritize Resource uploads over Assignments near Quiz weeks.', impact: '+10 EPS', icon: <BookOpen size={20} color="#6366f1" /> },
                  { title: 'Workload Balancing', desc: 'Maintain student study hours in the Green Zone for 3 consecutive weeks.', impact: '+15 EPS', icon: <Clock size={20} color="#10b981" /> },
                  { title: 'Priority Discipline', desc: 'Avoid displacing lower-credit modules during peak weeks.', impact: '+5 EPS', icon: <Target size={20} color="#f59e0b" /> }
                ].map((g, i) => (
                  <div key={i} style={{ padding: '1.25rem', background: 'rgba(255,255,255,0.02)', border: `1px solid ${styles.colors.border}`, borderRadius: '16px', textAlign: 'left' }}>
                    <div style={{ marginBottom: '0.75rem' }}>{g.icon}</div>
                    <h5 style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: 'white' }}>{g.title}</h5>
                    <p style={{ margin: '0 0 1rem 0', fontSize: '0.75rem', color: styles.label.color, lineHeight: 1.4 }}>{g.desc}</p>
                    <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <TrendingUp size={14} /> {g.impact}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(99,102,241,0.05)', borderRadius: '12px', border: '1px solid rgba(99,102,241,0.2)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Lightbulb size={24} color="#6366f1" />
                <div style={{ fontSize: '0.8rem', lineHeight: 1.5 }}>
                  <strong style={{ color: 'white' }}>Pro Tip:</strong> High EPS scores unlock <strong>Advanced Analytics</strong> and let you see the <strong>Predicted Performance Heatmap</strong> for your next major exam!
                </div>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div style={styles.dashboard}>
      {notification && (
        <Toast
          message={notification.msg}
          type={notification.type}
          action={notification.action}
          onAction={notification.onAction}
          onClose={() => setNotification(null)}
        />
      )}

      <aside style={{ ...styles.sidebar, background: styles.sidebar.background }}>
        <div style={styles.sidebarHeader}>
          <Brain size={32} color="#6366f1" />
          <span style={{ fontSize: '1.25rem', fontWeight: 700, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>IntelBud</span>
        </div>
        <nav style={styles.sidebarNav}>
          <button style={activeTab === 'overview' ? { ...styles.navBtn, ...styles.navBtnActive } : styles.navBtn} onClick={() => setActiveTab('overview')}><PieChart size={20} /> Overview</button>
          <button style={activeTab === 'upload' ? { ...styles.navBtn, ...styles.navBtnActive } : styles.navBtn} onClick={() => setActiveTab('upload')}><Upload size={20} /> Upload Work</button>
          <button style={activeTab === 'students' ? { ...styles.navBtn, ...styles.navBtnActive } : styles.navBtn} onClick={() => setActiveTab('students')}><Users size={20} /> Students</button>
          <button style={activeTab === 'calendar' ? { ...styles.navBtn, ...styles.navBtnActive } : styles.navBtn} onClick={() => setActiveTab('calendar')}><Calendar size={20} /> Calendar</button>
          <button style={activeTab === 'analytics' ? { ...styles.navBtn, ...styles.navBtnActive } : styles.navBtn} onClick={() => setActiveTab('analytics')}><BarChart3 size={20} /> Analytics</button>
        </nav>
        <button style={styles.logoutBtn} onClick={onLogout}><LogOut size={20} /> Logout</button>
      </aside>

      <main style={styles.mainContent}>
        <header style={styles.header}>
          <div>
            <h1 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Welcome, Professor {user.name.split(' ')[0]}! 👨‍🏫</h1>
            <p style={{ color: styles.label.color }}>You are managing <strong style={{ color: '#6366f1' }}>{COURSES.find(c => c.id === user.course)?.name || 'All Courses'}</strong> today.</p>
          </div>
          <div style={{ ...styles.iqBadge, borderColor: profScore < 60 ? '#ef4444' : '#10b981', position: 'relative', width: 60, height: 60, borderRadius: '50%', padding: 0, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'absolute', inset: 0, background: `conic-gradient(${profScore < 60 ? '#ef4444' : '#10b981'} ${profScore * 3.6}deg, transparent ${profScore * 3.6}deg)` }}></div>
            <div style={{ position: 'absolute', inset: 4, background: styles.app.background, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>{profScore}</span>
              <span style={{ fontSize: '0.5rem', textTransform: 'uppercase' }}>Score</span>
            </div>
          </div>
        </header>

        {conflicts.length > 0 && activeTab === 'overview' && (
          <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
            {conflicts.map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 1rem', borderRadius: '12px', background: c.severity === 'critical' ? 'rgba(239,68,68,0.1)' : 'rgba(245,158,11,0.1)', border: `1px solid ${c.severity === 'critical' ? 'rgba(239,68,68,0.3)' : 'rgba(245,158,11,0.3)'}`, color: c.severity === 'critical' ? '#ef4444' : '#f59e0b' }}>
                <AlertTriangle size={20} /><span>{c.message}</span>
              </div>
            ))}
          </div>
        )}


        {renderContent()}
      </main>



      {showSubjectModal && selectedSubject && (
        <div style={styles.modal} onClick={() => setShowSubjectModal(false)}>
          <div className="animate-pop-in" style={{ ...styles.modalContent, width: '450px' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: `1px solid ${styles.colors.border}` }}>
              <div style={{ width: 48, height: 48, borderRadius: '12px', background: `${selectedSubject.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: selectedSubject.color }}>
                <BookOpen size={24} />
              </div>
              <div>
                <h2 style={{ fontSize: '1.25rem', margin: 0 }}>{selectedSubject.name}</h2>
                <span style={{ fontSize: '0.85rem', color: styles.label.color }}>Course Action Hub</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <button
                className="hover-scale"
                onClick={() => {
                  setSelectedCourse(selectedSubject);
                  setActiveTab('upload');
                  setShowSubjectModal(false);
                }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '1.25rem', padding: '1.25rem',
                  background: 'rgba(255,255,255,0.03)', border: `1px solid ${styles.colors.border}`,
                  borderRadius: '16px', color: 'white', cursor: 'pointer', textAlign: 'left',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#6366f1'}
                onMouseLeave={e => e.currentTarget.style.borderColor = styles.colors.border}
              >
                <div style={{ width: 40, height: 40, borderRadius: '10px', background: '#6366f122', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6366f1' }}>
                  <Upload size={20} />
                </div>
                <div style={{ flex: 1 }}>
                  <strong style={{ display: 'block', marginBottom: '0.25rem' }}>Upload New Workload</strong>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: styles.label.color }}>Add assignments or tests for this course.</p>
                </div>
                <ChevronRight size={20} color={styles.label.color} />
              </button>

              <button
                className="hover-scale"
                onClick={() => {
                  showToast(`Live Pulse: 24 students currently studying ${selectedSubject.name.split(' ')[0]}`, "info");
                  setShowSubjectModal(false);
                }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '1.25rem', padding: '1.25rem',
                  background: 'rgba(255,255,255,0.03)', border: `1px solid ${styles.colors.border}`,
                  borderRadius: '16px', color: 'white', cursor: 'pointer', textAlign: 'left',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#10b981'}
                onMouseLeave={e => e.currentTarget.style.borderColor = styles.colors.border}
              >
                <div style={{ width: 40, height: 40, borderRadius: '10px', background: '#10b98122', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#10b981' }}>
                  <Activity size={20} />
                </div>
                <div style={{ flex: 1 }}>
                  <strong style={{ display: 'block', marginBottom: '0.25rem' }}>Live Student Pulse</strong>
                  <p style={{ margin: 0, fontSize: '0.8rem', color: styles.label.color }}>Monitor real-time engagement and fatigue.</p>
                </div>
                <ChevronRight size={20} color={styles.label.color} />
              </button>
            </div>

            <button
              onClick={() => setShowSubjectModal(false)}
              style={{ width: '100%', marginTop: '1.5rem', padding: '0.75rem', background: 'transparent', border: `1px solid ${styles.colors.border}`, borderRadius: '12px', color: styles.label.color, cursor: 'pointer' }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================
// MAIN APP
// ============================================
export default function IntelBud() {
  const [user, setUser] = useState(null); // { type: 'student' | 'professor', ... }
  const [theme, setTheme] = useState('dark');
  const [tasks, setTasks] = useState(INITIAL_TASKS);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleAddTask = (newTask) => {
    setTasks(prev => [...prev, newTask]);
  };

  const handleUpdateTask = (updatedTask) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === updatedTask.id ? updatedTask : task
      )
    );
  };

  const handleDeleteTask = (taskId) => {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
  };

  const handleUpdateTaskStatus = (taskId, newStatus) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  };

  return (
    <div>
      {!user ? (
        <LoginPage onLogin={handleLogin} theme={theme} toggleTheme={setTheme} />
      ) : user.type === 'student' ? (
        user.startQuiz && !user.category ? (
          <QuizPage onComplete={(data) => setUser({ ...user, ...data })} theme={theme} />
        ) : (
          <StudentDashboard user={user} onLogout={() => setUser(null)} theme={theme} tasks={tasks} updateTaskStatus={handleUpdateTaskStatus} />
        )
      ) : (
        <ProfessorDashboard
          user={user}
          onLogout={() => setUser(null)}
          theme={theme}
          workloads={tasks}
          addTask={handleAddTask}
          updateTask={handleUpdateTask}
          deleteTask={handleDeleteTask}
        />
      )}
    </div>
  );
}

