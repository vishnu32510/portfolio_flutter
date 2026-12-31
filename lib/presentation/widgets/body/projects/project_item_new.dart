import 'dart:math';
import 'dart:ui';

import 'package:flutter/material.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';

import '../../../../core/services/analytics_service.dart';
import '../../../../core/services/services.dart';
import '../../../../core/utils/app_extensions.dart';
import '../../../../core/utils/app_sizes.dart';
import '../../../../core/utils/app_styles.dart';
import '../../../../core/widgets/sequential_animator.dart';
import '../../../../data/models/project.dart';
import '../technical_skills/skill_chip.dart';

class ProjectItemNew extends StatefulWidget {
  const ProjectItemNew({super.key, required this.project});

  final Project project;

  @override
  State<ProjectItemNew> createState() => _ProjectItemNewState();
}

class _ProjectItemNewState extends State<ProjectItemNew> {
  bool _isHovered = false;

  Color _getStatusColor(String? status) {
    if (status == null) return Colors.green;
    final lowerStatus = status.toLowerCase();
    if (lowerStatus.contains('progress')) return Colors.amber;
    if (lowerStatus.contains('completed') || lowerStatus.contains('done')) {
      return Colors.green;
    }
    if (lowerStatus.contains('hold') || lowerStatus.contains('paused')) {
      return Colors.orange;
    }
    return Colors.purple;
  }

  Widget _buildMainProjectImage(ColorScheme colors, bool isDark) {
    final hasGif =
        widget.project.gifUrl != null && widget.project.gifUrl!.isNotEmpty;

    // When gifUrl is set: main area = GIF (big)
    if (hasGif) {
      return Image.network(
        widget.project.gifUrl!,
        fit: BoxFit.contain,
        loadingBuilder: (context, child, loadingProgress) {
          if (loadingProgress == null) return child;
          return Center(
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                SizedBox(
                  width: 40,
                  height: 40,
                  child: CircularProgressIndicator(
                    strokeWidth: 2,
                    value: loadingProgress.expectedTotalBytes != null
                        ? loadingProgress.cumulativeBytesLoaded /
                              loadingProgress.expectedTotalBytes!
                        : null,
                  ),
                ),
                if (loadingProgress.expectedTotalBytes != null)
                  Padding(
                    padding: const EdgeInsets.only(top: 8.0),
                    child: Text(
                      'Loading…',
                      style: TextStyle(
                        fontSize: 12,
                        color: colors.onSurface.withValues(alpha: 0.6),
                      ),
                    ),
                  ),
              ],
            ),
          );
        },
        errorBuilder: (context, error, stackTrace) => Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              FaIcon(
                FontAwesomeIcons.image,
                size: AppSizes.iconHuge,
                color: colors.onSurface.withValues(alpha: 0.3),
              ),
              const SizedBox(height: 8),
              Text(
                'GIF unavailable',
                style: TextStyle(
                  fontSize: 12,
                  color: colors.onSurface.withValues(alpha: 0.5),
                ),
              ),
            ],
          ),
        ),
      );
    }

    // No gifUrl: main area = logo/image as before
    if (widget.project.imageUrl.isNotEmpty) {
      return widget.project.isAsset
          ? Image.asset(
              widget.project.imageUrl,
              fit: BoxFit.contain,
              errorBuilder: (context, error, stackTrace) => Center(
                child: FaIcon(
                  FontAwesomeIcons.image,
                  size: AppSizes.iconHuge,
                  color: colors.onSurface.withValues(alpha: 0.3),
                ),
              ),
            )
          : Image.network(
              widget.project.imageUrl,
              fit: BoxFit.contain,
              errorBuilder: (context, error, stackTrace) => Center(
                child: FaIcon(
                  FontAwesomeIcons.image,
                  size: AppSizes.iconHuge,
                  color: colors.onSurface.withValues(alpha: 0.3),
                ),
              ),
            );
    }
    return Center(
      child: FaIcon(
        FontAwesomeIcons.code,
        size: AppSizes.iconHuge,
        color: colors.onSurface.withValues(alpha: 0.3),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final colors = Theme.of(context).colorScheme;
    final height = context.height / (context.isMobile ? 2 : 2.5);
    final minHeight = max<double>(height, 380.0);
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return MouseRegion(
      onEnter: (_) => setState(() => _isHovered = true),
      onExit: (_) => setState(() => _isHovered = false),
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 200),
        height: height,
        width: context.isMobile ? context.width * 0.8 : context.width / 5,
        transform: Matrix4.diagonal3Values(
          _isHovered ? 1.02 : 1.0,
          _isHovered ? 1.02 : 1.0,
          1.0,
        ),
        constraints: const BoxConstraints(
          minHeight: 380,
          minWidth: 350,
          maxHeight: 500,
        ),
        decoration: BoxDecoration(
          borderRadius: AppSizes.borderRadiusRegular,
          border: Border.all(
            color: _isHovered
                ? colors.primary.withValues(alpha: 0.5)
                : colors.outline.withValues(alpha: 0.2),
            width: _isHovered ? 1.5 : 1.0,
          ),
          boxShadow: [
            BoxShadow(
              color: _isHovered
                  ? colors.primary.withValues(alpha: 0.15)
                  : Colors.black.withValues(alpha: 0.05),
              blurRadius: _isHovered ? 20 : 10,
              offset: Offset(0, _isHovered ? 8 : 4),
              spreadRadius: _isHovered ? 2 : 0,
            ),
          ],
        ),
        child: ClipRRect(
          borderRadius: AppSizes.borderRadiusRegular,
          child: BackdropFilter(
            filter: ImageFilter.blur(sigmaX: 10, sigmaY: 10),
            child: Container(
              color: isDark
                  ? Colors.black.withValues(alpha: 0.3)
                  : Colors.white.withValues(alpha: 0.7),
              child: Column(
                mainAxisSize: MainAxisSize.min,
                mainAxisAlignment: MainAxisAlignment.start,
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Container(
                    height: minHeight / 2.5,
                    width: double.infinity,
                    decoration: BoxDecoration(
                      color: isDark
                          ? Colors.black.withValues(alpha: 0.2)
                          : Colors.white.withValues(alpha: 0.5),
                      border: Border(
                        bottom: BorderSide(
                          color: colors.outline.withValues(alpha: 0.1),
                        ),
                      ),
                    ),
                    padding: EdgeInsets.all(AppSizes.spacingMedium),
                    child: Stack(
                      clipBehavior: Clip.none,
                      children: [
                        // Main area: when gifUrl is set show GIF (big), else show logo/image
                        Positioned.fill(
                          child: _buildMainProjectImage(colors, isDark),
                        ),
                        // Top-right: logo only (when gifUrl is set, logo is on the side)
                        if (widget.project.gifUrl != null &&
                            widget.project.gifUrl!.isNotEmpty &&
                            widget.project.imageUrl.isNotEmpty)
                          Positioned(
                            top: 0,
                            right: 0,
                            child: ClipRRect(
                              borderRadius: BorderRadius.circular(8),
                              child: Container(
                                width: 48,
                                height: 48,
                                decoration: BoxDecoration(
                                  color: isDark
                                      ? Colors.black.withValues(alpha: 0.6)
                                      : Colors.white.withValues(alpha: 0.9),
                                  borderRadius: BorderRadius.circular(8),
                                  border: Border.all(
                                    color: colors.outline.withValues(
                                      alpha: 0.25,
                                    ),
                                  ),
                                ),
                                child: widget.project.isAsset
                                    ? Image.asset(
                                        widget.project.imageUrl,
                                        fit: BoxFit.cover,
                                        errorBuilder:
                                            (context, error, stackTrace) =>
                                                FaIcon(
                                                  FontAwesomeIcons.image,
                                                  size: 22,
                                                  color: colors.onSurface
                                                      .withValues(alpha: 0.4),
                                                ),
                                      )
                                    : Image.network(
                                        widget.project.imageUrl,
                                        fit: BoxFit.cover,
                                        loadingBuilder: (context, child, loadingProgress) {
                                          if (loadingProgress == null) {
                                            return child;
                                          }
                                          return Center(
                                            child: SizedBox(
                                              width: 22,
                                              height: 22,
                                              child: CircularProgressIndicator(
                                                strokeWidth: 2,
                                                value:
                                                    loadingProgress
                                                            .expectedTotalBytes !=
                                                        null
                                                    ? loadingProgress
                                                              .cumulativeBytesLoaded /
                                                          loadingProgress
                                                              .expectedTotalBytes!
                                                    : null,
                                              ),
                                            ),
                                          );
                                        },
                                        errorBuilder:
                                            (context, error, stackTrace) =>
                                                FaIcon(
                                                  FontAwesomeIcons.image,
                                                  size: 22,
                                                  color: colors.onSurface
                                                      .withValues(alpha: 0.4),
                                                ),
                                      ),
                              ),
                            ),
                          ),
                      ],
                    ),
                  ),
                  Expanded(
                    child: Container(
                      padding: AppSizes.paddingLarge,
                      child: Column(
                        mainAxisSize: MainAxisSize.min,
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            mainAxisSize: MainAxisSize.max,
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            crossAxisAlignment: CrossAxisAlignment.center,
                            children: [
                              Flexible(
                                child: FittedBox(
                                  child: SelectableText(
                                    widget.project.name,
                                    style: AppStyles.largeTextBold(),
                                  ),
                                ),
                              ),
                              if (widget.project.status != null &&
                                  widget.project.status!.isNotEmpty)
                                Container(
                                  padding: AppSizes.paddingXS,
                                  decoration: BoxDecoration(
                                    borderRadius: AppSizes.borderRadiusXS,
                                    color: _getStatusColor(
                                      widget.project.status,
                                    ).withValues(alpha: 0.1),
                                    border: Border.all(
                                      width: 0.3,
                                      color: _getStatusColor(
                                        widget.project.status,
                                      ),
                                    ),
                                  ),
                                  child: SelectableText(
                                    widget.project.status!,
                                    style: AppStyles.extraSmallText(
                                      textColor: _getStatusColor(
                                        widget.project.status,
                                      ),
                                    ),
                                  ),
                                ),
                            ],
                          ),
                          SizedBox(height: AppSizes.spacingSmallRegular),
                          Expanded(
                            child: SelectableText(
                              widget.project.description,
                              style: AppStyles.regularText(
                                textColor: colors.onSurface.withValues(
                                  alpha: 0.7,
                                ),
                              ),
                              maxLines: 4,
                            ),
                          ),
                          SizedBox(height: AppSizes.spacingSmallRegular),
                          SequentialAnimator(
                            delay: const Duration(milliseconds: 400),
                            itemDuration: const Duration(milliseconds: 200),
                            curve: Curves.bounceInOut,
                            animationBuilder: (child, animation) =>
                                ScaleTransition(
                                  scale: Tween<double>(
                                    begin: 0,
                                    end: 1,
                                  ).animate(animation),
                                  child: child,
                                ),
                            builder: (children) {
                              final spacedChildren = <Widget>[];
                              for (int i = 0; i < children.length; i++) {
                                spacedChildren.add(children[i]);
                                if (i < children.length - 1) {
                                  spacedChildren.add(
                                    SizedBox(
                                      width: AppSizes.spacingSmall,
                                      height: AppSizes.spacingSmall,
                                    ),
                                  );
                                }
                              }
                              return Wrap(
                                alignment: WrapAlignment.start,
                                runAlignment: WrapAlignment.start,
                                spacing: AppSizes.spacingSmall,
                                runSpacing: AppSizes.spacingSmall,
                                children: spacedChildren,
                              );
                            },
                            children: widget.project.techStack
                                .map(
                                  (tech) =>
                                      SkillChip(skillName: tech, compact: true),
                                )
                                .toList(),
                          ),
                          SizedBox(height: AppSizes.spacingSmallRegular),
                          Divider(
                            color: colors.outline.withValues(alpha: 0.3),
                            height: 1,
                          ),
                          SizedBox(height: AppSizes.spacingSmallRegular),
                          Wrap(
                            spacing: AppSizes.spacingLarge,
                            runSpacing: AppSizes.spacingSmall,
                            crossAxisAlignment: WrapCrossAlignment.center,
                            children: [
                              if (widget.project.githubRepoLink != null)
                                _buildLink(
                                  context,
                                  FontAwesomeIcons.code,
                                  'Code',
                                  widget.project.githubRepoLink!,
                                ),
                              if (widget.project.demoLink != null)
                                _buildLink(
                                  context,
                                  FontAwesomeIcons.upRightFromSquare,
                                  'Demo',
                                  widget.project.demoLink!,
                                ),
                              if (widget.project.appStoreLink != null)
                                _buildLink(
                                  context,
                                  FontAwesomeIcons.appStoreIos,
                                  'App Store',
                                  widget.project.appStoreLink!,
                                ),
                            ],
                          ),
                        ],
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildLink(
    BuildContext context,
    dynamic icon,
    String label,
    String url,
  ) {
    return MouseRegion(
      cursor: SystemMouseCursors.click,
      child: Tooltip(
        message: 'Open $label for ${widget.project.name}',
        child: Semantics(
          link: true,
          label: 'Open $label for ${widget.project.name}',
          child: GestureDetector(
            onTap: () {
              AnalyticsService.logProjectClick(
                projectName: widget.project.name,
                linkType: label,
                url: url,
              );
              OpenLinkService().openUrl(link: url);
            },
            child: Row(
              mainAxisSize: MainAxisSize.min,
              mainAxisAlignment: MainAxisAlignment.start,
              crossAxisAlignment: CrossAxisAlignment.center,
              children: [
                if (icon is FaIconData)
                  FaIcon(
                    icon,
                    size: AppSizes.iconXS,
                    color: Theme.of(
                      context,
                    ).colorScheme.onSurface.withValues(alpha: 0.7),
                  )
                else if (icon is IconData)
                  Icon(
                    icon,
                    size: AppSizes.iconXS,
                    color: Theme.of(
                      context,
                    ).colorScheme.onSurface.withValues(alpha: 0.7),
                  ),
                SizedBox(width: AppSizes.spacingSmallRegular),
                Text(
                  label,
                  style: AppStyles.smallText(
                    textColor: Theme.of(
                      context,
                    ).colorScheme.onSurface.withValues(alpha: 0.7),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class AnimatedProjectItem extends StatelessWidget {
  const AnimatedProjectItem({super.key, required this.project});

  final Project project;

  @override
  Widget build(BuildContext context) {
    return TweenAnimationBuilder<double>(
      tween: Tween(begin: 0, end: 1),
      duration: const Duration(milliseconds: 300),
      builder: (_, value, child) => Transform.scale(
        scale: value,
        child: Opacity(opacity: value, child: child),
      ),
      child: ProjectItemNew(project: project),
    );
  }
}
