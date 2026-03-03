import { createRoot } from 'react-dom/client';
import { StrictMode, CSSProperties, useMemo, useState } from 'react';
import clsx from 'clsx';

import { Article } from './components/article/Article';
import { ArticleParamsForm } from './components/article-params-form/ArticleParamsForm';
import {
	ArticleStateType,
	defaultArticleState,
} from './constants/articleProps';

import './styles/index.scss';
import styles from './styles/index.module.scss';

const domNode = document.getElementById('root') as HTMLDivElement;
const root = createRoot(domNode);

const App = () => {
	const [isSidebarOpen, setIsSidebarOpen] = useState(false);

	const [appliedArticleState, setAppliedArticleState] =
		useState<ArticleStateType>(defaultArticleState);

	const [formArticleState, setFormArticleState] =
		useState<ArticleStateType>(defaultArticleState);

	const handleToggleSidebar = () => {
		setIsSidebarOpen((prev) => !prev);
	};

	const handleCloseSidebar = () => {
		setIsSidebarOpen(false);
	};

	const handleApply = () => {
		setAppliedArticleState(formArticleState);
	};

	const handleReset = () => {
		setFormArticleState(defaultArticleState);
		setAppliedArticleState(defaultArticleState);
	};

	const mainStyle = useMemo(
		() =>
			({
				'--font-family': appliedArticleState.fontFamilyOption.value,
				'--font-size': appliedArticleState.fontSizeOption.value,
				'--font-color': appliedArticleState.fontColor.value,
				'--container-width': appliedArticleState.contentWidth.value,
				'--bg-color': appliedArticleState.backgroundColor.value,
			} as CSSProperties),
		[appliedArticleState]
	);

	return (
		<main className={clsx(styles.main)} style={mainStyle}>
			<ArticleParamsForm
				isOpen={isSidebarOpen}
				value={formArticleState}
				onChange={setFormArticleState}
				onApply={handleApply}
				onReset={handleReset}
				onToggle={handleToggleSidebar}
				onClose={handleCloseSidebar}
			/>
			<Article />
		</main>
	);
};

root.render(
	<StrictMode>
		<App />
	</StrictMode>
);
