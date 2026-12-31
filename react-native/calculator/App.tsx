import React, {useState} from 'react';
import {Pressable, StatusBar, StyleSheet, Text, View} from 'react-native';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';

const KEYS = [
  ['C', '⌫', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['00', '0', '.', '='],
];
const OPS = ['÷', '×', '−', '+'];

// × and ÷ go before + and −, without eval.
function solve(expr: string): string {
  const t = expr.match(/(^−)?\d*\.?\d+(e[+-]?\d+)?|\d+\.|[÷×−+]/g);
  if (!t) return '';
  if (OPS.includes(t[t.length - 1])) t.pop();
  const num = (s: string) => Number(s.replace('−', '-'));
  const sums = [num(t[0])];
  for (let i = 1; i < t.length; i += 2) {
    const n = num(t[i + 1]);
    if (t[i] === '×') sums[sums.length - 1] *= n;
    else if (t[i] === '÷') sums[sums.length - 1] /= n;
    else sums.push(t[i] === '−' ? -n : n);
  }
  const r = sums.reduce((a, b) => a + b, 0);
  if (!Number.isFinite(r)) return 'Error';
  return String(Number(r.toPrecision(12))).replace(/^-/, '−');
}

function press(e: string, k: string): string {
  if (e === 'Error') e = '';
  if (k === 'C') return '';
  if (k === '⌫') return e.slice(0, -1);
  if (k === '=') return solve(e);
  if (OPS.includes(k)) {
    if (!e) return k === '−' ? k : '';
    if (e === '−') return e;
    return (OPS.includes(e.slice(-1)) ? e.slice(0, -1) : e) + k;
  }
  const last = e.split(/[÷×−+]/).pop() ?? '';
  if (k === '%') {
    return /\d$/.test(last)
      ? e.slice(0, -last.length) + String(Number((Number(last) / 100).toPrecision(12)))
      : e;
  }
  if (k === '.') return last.includes('.') ? e : e + (last ? '.' : '0.');
  if (k === '00' && (last === '' || last === '0')) return last ? e : e + '0';
  return last === '0' ? e.slice(0, -1) + k : e + k;
}

export default function App() {
  const [expr, setExpr] = useState('');
  const preview = /[÷×−+]/.test(expr.slice(1)) ? solve(expr) : '';
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={s.screen}>
        <View style={s.display}>
          <Text style={s.expr} numberOfLines={2} adjustsFontSizeToFit>{expr || '0'}</Text>
          <Text style={s.preview}>{preview}</Text>
        </View>
        {KEYS.map(row => (
          <View key={row.join()} style={s.row}>
            {row.map(k => (
              <Pressable
                key={k}
                onPress={() => setExpr(e => press(e, k))}
                style={({pressed}) => [
                  s.key,
                  OPS.includes(k) && s.op,
                  k === '=' && s.equals,
                  pressed && s.pressed,
                ]}>
                <Text style={s.label}>{k}</Text>
              </Pressable>
            ))}
          </View>
        ))}
        <Text style={s.tag}>Created using Gratux</Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const s = StyleSheet.create({
  screen: {flex: 1, backgroundColor: '#101114', padding: 12},
  display: {flex: 1, justifyContent: 'flex-end', alignItems: 'flex-end', padding: 8},
  expr: {color: '#fff', fontSize: 56},
  preview: {color: '#8b8f98', fontSize: 28, minHeight: 36},
  row: {flexDirection: 'row', gap: 10, marginTop: 10},
  key: {flex: 1, aspectRatio: 1, borderRadius: 100, backgroundColor: '#23252b', alignItems: 'center', justifyContent: 'center'},
  op: {backgroundColor: '#3a4a6b'},
  equals: {backgroundColor: '#f08c2e'},
  pressed: {opacity: 0.6},
  tag: {color: '#8b8f98', fontSize: 13, textAlign: 'center', marginTop: 12},
  label: {color: '#fff', fontSize: 28},
});
