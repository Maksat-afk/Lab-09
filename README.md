# Lab 09 — Performance Optimization

## Memoization
Использованы React.memo (UserCard), useMemo (AnalyticsChart) и useCallback (ParentComponent) для уменьшения лишних рендеров и кэширования вычислений.

## Virtualization
Для списка из 10 000 элементов использован react-window. VirtualList рендерит только видимые элементы, RegularList — все. Виртуализация улучшает производительность.

## Вывод
Методы оптимизации помогают снизить количество рендеров и повысить скорость работы приложения.