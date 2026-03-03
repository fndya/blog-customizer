import { useEffect, useRef } from 'react';
import clsx from 'clsx';

import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Text } from 'src/ui/text';
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { RadioGroup } from 'src/ui/radio-group';

import {
	ArticleStateType,
	fontFamilyOptions,
	fontSizeOptions,
	fontColors,
	backgroundColors,
	contentWidthArr,
} from 'src/constants/articleProps';

import styles from './ArticleParamsForm.module.scss';

type ArticleParamsFormProps = {
	isOpen: boolean;
	value: ArticleStateType;
	onChange: (next: ArticleStateType) => void;
	onApply: () => void;
	onReset: () => void;
	onToggle: () => void;
	onClose: () => void;
};

export const ArticleParamsForm = ({
	isOpen,
	value,
	onChange,
	onApply,
	onReset,
	onToggle,
	onClose,
}: ArticleParamsFormProps) => {
	const asideRef = useRef<HTMLElement | null>(null);

	useEffect(() => {
		if (!isOpen) return;

		const handleClick = (event: MouseEvent) => {
			const target = event.target as Node;
			if (!asideRef.current?.contains(target)) {
				onClose();
			}
		};

		document.addEventListener('mousedown', handleClick);
		return () => {
			document.removeEventListener('mousedown', handleClick);
		};
	}, [isOpen, onClose]);

	const handleSubmit = (event: React.FormEvent) => {
		event.preventDefault();
		onApply();
	};

	const handleReset = (event: React.FormEvent) => {
		event.preventDefault();
		onReset();
	};

	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={onToggle} />

			<aside
				ref={asideRef}
				className={clsx(styles.container, {
					[styles.container_open]: isOpen,
				})}>
				<form
					className={styles.form}
					onSubmit={handleSubmit}
					onReset={handleReset}>
					<Text size={31} weight={800}>
						Настройки статьи
					</Text>

					{/* Шрифт */}
					<Select
						title='Шрифт'
						selected={value.fontFamilyOption}
						options={fontFamilyOptions}
						onChange={(option) =>
							onChange({ ...value, fontFamilyOption: option })
						}
					/>

					{/* Размер шрифта */}
					<RadioGroup
						title='Размер шрифта'
						name='fontSize'
						options={fontSizeOptions}
						selected={value.fontSizeOption}
						onChange={(option) =>
							onChange({ ...value, fontSizeOption: option })
						}
					/>

					{/* Цвет шрифта */}
					<Select
						title='Цвет шрифта'
						selected={value.fontColor}
						options={fontColors}
						onChange={(option) => onChange({ ...value, fontColor: option })}
					/>

					<Separator />

					{/* Цвет фона */}
					<Select
						title='Цвет фона'
						selected={value.backgroundColor}
						options={backgroundColors}
						onChange={(option) =>
							onChange({ ...value, backgroundColor: option })
						}
					/>

					{/* Ширина контента */}
					<Select
						title='Ширина контента'
						selected={value.contentWidth}
						options={contentWidthArr}
						onChange={(option) => onChange({ ...value, contentWidth: option })}
					/>

					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
