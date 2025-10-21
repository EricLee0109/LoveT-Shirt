import React, { JSX } from 'react';
import clsx from 'clsx';

type SpacingSize = 'sm' | 'md' | 'lg' | 'xl';

interface ContainerProps {
  children: React.ReactNode;
  spacing?: SpacingSize;
  container?: boolean;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

// Spacing mapping
const spacingMap: Record<SpacingSize, string> = {
  sm: 'px-5 lg:px-0 py-2',
  md: 'px-5 lg:px-0 py-4',
  lg: 'px-5 lg:px-0 py-6',
  xl: 'px-5 lg:px-0 py-8',
};

const Container: React.FC<ContainerProps> = ({
  children,
  spacing = 'md',
  container = false,
  className = '',
  as: Component = 'div',
}) => {
  const spacingClasses = spacingMap[spacing];

  const containerClasses = container ? 'container mx-auto' : '';

  const combinedClasses = clsx(containerClasses, spacingClasses, className);

  return <Component className={combinedClasses}>{children}</Component>;
};

export default Container;

// Export với tên khác để sử dụng linh hoạt
export { Container };

// Các variant shortcuts
export const ContainerSm: React.FC<Omit<ContainerProps, 'spacing'>> = (props) => (
  <Container {...props} spacing='sm' />
);

export const ContainerMd: React.FC<Omit<ContainerProps, 'spacing'>> = (props) => (
  <Container {...props} spacing='md' />
);

export const ContainerLg: React.FC<Omit<ContainerProps, 'spacing'>> = (props) => (
  <Container {...props} spacing='lg' />
);

export const ContainerXl: React.FC<Omit<ContainerProps, 'spacing'>> = (props) => (
  <Container {...props} spacing='xl' />
);

// Container với container option enabled
export const PageContainer: React.FC<Omit<ContainerProps, 'container'>> = (props) => (
  <Container {...props} container={true} />
);
